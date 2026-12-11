// Riceve il form "Richiedi un preventivo" e lo inoltra per email con Resend.
// Variabili d'ambiente (impostale su Vercel → Settings → Environment Variables):
//   RESEND_API_KEY   chiave API di Resend (obbligatoria)
//   PREVENTIVI_TO    destinatari, separati da virgola (predefinito info@panariello.com)
//   PREVENTIVI_FROM  mittente su un dominio verificato in Resend, es. "Sito Panariello <sito@panariello.com>"

const MAX_PDF_BYTES = 4 * 1024 * 1024; // le funzioni Vercel accettano al massimo 4,5 MB di richiesta
const RESEND_URL = "https://api.resend.com/emails";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

// Testo su una riga, senza a capo (evita intestazioni email manipolate).
function line(value, max) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeFilename(name) {
  const base = String(name || "progetto")
    .replace(/\.pdf$/i, "")
    .replace(/[^\w.\- ]+/g, "_")
    .trim()
    .slice(0, 80);
  return `${base || "progetto"}.pdf`;
}

function readFields(form) {
  return {
    nome: line(form.get("nome"), 120),
    telefono: line(form.get("telefono"), 40),
    email: line(form.get("email"), 160),
    comune: line(form.get("comune"), 120),
    messaggio: String(form.get("messaggio") ?? "").trim().slice(0, 5000),
    interessi: form.getAll("interessi").map((value) => line(value, 60)).filter(Boolean).slice(0, 10),
    visita: form.get("visita") === "on",
    contatto: line(form.get("contatto"), 20) || "Telefono",
    privacy: form.get("privacy") === "si",
  };
}

function invalidFields(data) {
  const fields = [];
  if (!data.nome) fields.push("nome");
  if (data.telefono.replace(/\D/g, "").length < 6) fields.push("telefono");
  if (!EMAIL_RE.test(data.email)) fields.push("email");
  if (!data.messaggio) fields.push("messaggio");
  if (!data.privacy) fields.push("privacy");
  return fields;
}

function buildEmail(data, attachment) {
  const rows = [
    ["Nome", data.nome],
    ["Telefono", data.telefono],
    ["Email", data.email],
    ["Comune", data.comune || "—"],
    ["Interessato a", data.interessi.join(", ") || "—"],
    ["Ricontattare via", data.contatto],
    ["Incontro in showroom", data.visita ? "Sì, vuole fissare un incontro" : "No"],
    ["Allegato", attachment ? attachment.filename : "Nessuno"],
  ];

  const text = [
    "Nuova richiesta di preventivo dal sito",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Messaggio:",
    data.messaggio,
  ].join("\n");

  const html = `<!doctype html><html lang="it"><body style="margin:0;padding:24px;background:#f4f3ef;font-family:Arial,sans-serif;color:#161817">
<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:10px;padding:28px">
<p style="margin:0 0 4px;color:#3d7a26;font-size:12px;letter-spacing:2px;text-transform:uppercase">Richiesta dal sito</p>
<h1 style="margin:0 0 20px;font-size:22px;font-weight:600">${escapeHtml(data.nome)}${data.visita ? " · vuole venire in showroom" : ""}</h1>
<table style="width:100%;border-collapse:collapse;font-size:15px">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="padding:8px 12px 8px 0;border-bottom:1px solid #eae8e2;color:#5d6262;white-space:nowrap;vertical-align:top">${escapeHtml(label)}</td><td style="padding:8px 0;border-bottom:1px solid #eae8e2">${escapeHtml(value)}</td></tr>`,
  )
  .join("\n")}
</table>
<h2 style="margin:24px 0 8px;font-size:15px">Messaggio</h2>
<p style="margin:0;font-size:15px;line-height:1.55;white-space:pre-wrap">${escapeHtml(data.messaggio)}</p>
<p style="margin:24px 0 0;font-size:13px;color:#5d6262">Rispondi a questa email per scrivere direttamente a ${escapeHtml(data.email)}.</p>
</div></body></html>`;

  const subject = `Richiesta preventivo: ${data.nome}${data.visita ? " (incontro in showroom)" : ""}`;
  return { subject, text, html };
}

export async function POST(request) {
  const type = request.headers.get("content-type") || "";
  if (!type.includes("multipart/form-data")) return json({ ok: false, error: "bad_request" }, 400);

  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_PDF_BYTES + 256 * 1024) return json({ ok: false, error: "file_too_large" }, 413);

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  // Campo trappola: le persone non lo vedono, i bot lo compilano. Rispondiamo "ok" senza inviare.
  if (line(form.get("azienda"), 200)) return json({ ok: true });

  const data = readFields(form);
  const fields = invalidFields(data);
  if (fields.length) return json({ ok: false, error: "invalid", fields }, 422);

  let attachment = null;
  const file = form.get("allegato");
  if (file && typeof file === "object" && file.size > 0) {
    if (file.size > MAX_PDF_BYTES) return json({ ok: false, error: "file_too_large" }, 413);
    const bytes = Buffer.from(await file.arrayBuffer());
    if (bytes.subarray(0, 5).toString("latin1") !== "%PDF-") return json({ ok: false, error: "not_pdf" }, 415);
    attachment = { filename: safeFilename(file.name), content: bytes.toString("base64") };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("preventivo: RESEND_API_KEY non impostata, richiesta non inviata");
    return json({ ok: false, error: "not_configured" }, 503);
  }

  const to = (process.env.PREVENTIVI_TO || "info@panariello.com").split(",").map((value) => value.trim()).filter(Boolean);
  const from = process.env.PREVENTIVI_FROM || "Sito Panariello <onboarding@resend.dev>";
  const { subject, text, html } = buildEmail(data, attachment);

  let response;
  try {
    response = await fetch(RESEND_URL, {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: data.email,
        subject,
        text,
        html,
        ...(attachment ? { attachments: [attachment] } : {}),
      }),
    });
  } catch (error) {
    console.error("preventivo: Resend non raggiungibile", error);
    return json({ ok: false, error: "send_failed" }, 502);
  }

  if (!response.ok) {
    console.error("preventivo: Resend ha risposto", response.status, await response.text().catch(() => ""));
    return json({ ok: false, error: "send_failed" }, 502);
  }

  return json({ ok: true });
}
