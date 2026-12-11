import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CaretLeft,
  CaretRight,
  CheckCircle,
  Clock,
  EnvelopeSimple,
  FacebookLogo,
  FilePdf,
  InstagramLogo,
  LinkedinLogo,
  List,
  MapPin,
  NavigationArrow,
  Paperclip,
  Phone,
  TiktokLogo,
  Trash,
  WarningCircle,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import {
  brands,
  categories,
  company,
  heroPhotos,
  photo,
  requestTypes,
  services,
  steps,
  works,
} from "./data.js";

const NAV = [
  { id: "lavori", label: "Lavori" },
  { id: "cosa-facciamo", label: "Cosa facciamo" },
  { id: "storia", label: "Storia" },
  { id: "showroom", label: "Showroom" },
];

const INITIAL_WORKS = 15;
const MAX_PDF_BYTES = 4 * 1024 * 1024;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
}

/* ---------- Header ---------- */

function Header({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="Panariello Falegnameria Sartoriale, torna all'inizio" onClick={() => setOpen(false)}>
          <img src="/brand/logo-panariello.png" alt="" width="640" height="275" />
        </a>
        <nav id="menu" className="nav" aria-label="Navigazione principale">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#preventivo" onClick={() => setOpen(false)}>
            Richiedi un preventivo <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </nav>
        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Chiudi il menu" : "Apri il menu"}>
          {open ? <X size={26} /> : <List size={26} />}
        </button>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-copy">
        <p className="eyebrow">Falegnameria sartoriale · Torre del Greco, dagli anni '60</p>
        <h1 id="hero-title">
          I tuoi desideri, <em>nelle nostre mani.</em>
        </h1>
        <div className="hero-lead">
          <p>
            Arredamenti, porte e infissi su misura. Li progettiamo insieme a te e li costruiamo nel nostro laboratorio,
            con la cura di una bottega di famiglia.
          </p>
          <div className="hero-actions">
            <a className="button" href="#lavori">
              Guarda i lavori <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
            <a className="text-link" href="#showroom">
              Vieni in showroom <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="hero-band" aria-label="Alcuni lavori Panariello">
        {heroPhotos.map((item, index) => (
          <figure className={`hero-photo hero-photo-${index + 1}`} key={item.slug}>
            <img
              src={photo(item.slug, 800)}
              srcSet={`${photo(item.slug, 800)} 800w, ${photo(item.slug, 1600)} 1600w`}
              sizes="(max-width: 760px) 70vw, 25vw"
              alt={item.alt}
              width="800"
              height={item.slug === "villa-porta-oro" ? 780 : 1200}
              fetchPriority={index < 2 ? "high" : undefined}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}

function Facts() {
  const facts = [
    ["60+", "anni di falegnameria di famiglia"],
    ["48 ore", "per un intervento di assistenza"],
    ["2", "controlli gratuiti nel primo anno"],
    ["3", "paesi esteri: Belgio, Svizzera, Marocco"],
  ];
  return (
    <section className="facts" aria-label="Panariello in breve">
      <div className="container facts-grid">
        {facts.map(([value, label]) => (
          <div className="fact" key={label} data-reveal>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Lavori ---------- */

function Works({ onOpen }) {
  const [filter, setFilter] = useState("tutti");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(
    () => (filter === "tutti" ? works : works.filter((item) => item.cats.includes(filter))),
    [filter],
  );
  const visible = showAll || filter !== "tutti" ? filtered : filtered.slice(0, INITIAL_WORKS);
  const counts = useMemo(() => {
    const result = { tutti: works.length };
    works.forEach((item) => item.cats.forEach((cat) => { result[cat] = (result[cat] || 0) + 1; }));
    return result;
  }, []);

  return (
    <section className="section works" id="lavori" aria-labelledby="works-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">I nostri lavori</p>
          <h2 id="works-title">Ogni pezzo è fatto per una casa sola.</h2>
          <p>
            Camerette, armadi, porte, finestre, blindati: alcune delle ultime realizzazioni, in case private e spazi pubblici.
            Tocca una foto per vederla da vicino.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filtra i lavori per tipo">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="filter"
              aria-pressed={filter === cat.id}
              onClick={() => { setFilter(cat.id); setShowAll(false); }}
            >
              {cat.label}
              <span className="filter-count">{counts[cat.id] || 0}</span>
            </button>
          ))}
        </div>

        <ul className="masonry" aria-live="polite">
          {visible.map((item, index) => (
            <li className="masonry-item" key={`${filter}-${item.slug}`} style={{ "--i": index % 12 }}>
              <button type="button" className="work" onClick={(event) => onOpen(filtered, index, event.currentTarget)}>
                <img
                  src={photo(item.slug, 800)}
                  alt={`${item.title}. ${item.place}`}
                  width={item.w}
                  height={item.h}
                  loading="lazy"
                  decoding="async"
                />
                <span className="work-caption" aria-hidden="true">
                  <strong>{item.title}</strong>
                  <span>{item.place}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {filter === "tutti" && !showAll && filtered.length > INITIAL_WORKS && (
          <div className="works-more">
            <button type="button" className="button button-outline" onClick={() => setShowAll(true)}>
              Mostra tutti i lavori ({filtered.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Lightbox({ list, index, onClose, onMove }) {
  const closeRef = useRef(null);
  const touchStart = useRef(null);
  const item = list[index];

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onMove(1);
      if (event.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onMove]);

  // Precarica la foto successiva per uno scorrimento senza attese.
  useEffect(() => {
    const next = list[(index + 1) % list.length];
    if (next) new Image().src = photo(next.slug, 1600);
  }, [index, list]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Foto ${index + 1} di ${list.length}: ${item.title}`}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const delta = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(delta) > 50) onMove(delta < 0 ? 1 : -1);
        touchStart.current = null;
      }}
    >
      <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label="Chiudi">
        <X size={26} />
      </button>
      <button type="button" className="lightbox-nav prev" onClick={() => onMove(-1)} aria-label="Foto precedente">
        <CaretLeft size={28} />
      </button>
      <figure className="lightbox-figure">
        <img key={item.slug} src={photo(item.slug, 1600)} alt={`${item.title}. ${item.place}`} />
        <figcaption>
          <span className="lightbox-count">{String(index + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}</span>
          <strong>{item.title}</strong>
          <span>{item.place}</span>
        </figcaption>
      </figure>
      <button type="button" className="lightbox-nav next" onClick={() => onMove(1)} aria-label="Foto successiva">
        <CaretRight size={28} />
      </button>
    </div>
  );
}

/* ---------- Progetto in evidenza ---------- */

function Feature({ onOpen }) {
  const villaWorks = works.filter((item) => item.place.startsWith("Villa storica"));
  return (
    <section className="section feature" aria-labelledby="feature-title">
      <div className="container feature-grid">
        <div className="feature-media" data-reveal>
          <img
            src="/foto/trame-preziose-villa-800.webp"
            srcSet="/foto/trame-preziose-villa-800.webp 800w, /foto/trame-preziose-villa-1080.webp 1080w"
            sizes="(max-width: 900px) 100vw, 50vw"
            alt="Facciata della villa storica con balcone e infissi restaurati"
            width="800"
            height="680"
            loading="lazy"
          />
        </div>
        <div className="feature-copy" data-reveal>
          <p className="eyebrow">Progetto in evidenza</p>
          <h2 id="feature-title">
            Trame Preziose. <em>L'arte che attraversa il tempo.</em>
          </h2>
          <p>
            La riqualificazione di una villa storica nel beneventano. Abbiamo riprodotto fedelmente forme e cornici originali:
            porte in legno massello laccate bianco puro, con decori in oro dipinti a mano, e infissi rispettosi dei vincoli storici.
          </p>
          <p className="feature-note">
            Il lavoro è raccontato in un documentario prodotto da Panariello Produzioni, con l'architetto Michele Laudanda.
          </p>
          <div className="feature-thumbs">
            {villaWorks.map((item) => (
              <button key={item.slug} type="button" onClick={(event) => onOpen(villaWorks, villaWorks.indexOf(item), event.currentTarget)}>
                <img src={photo(item.slug, 800)} alt={`${item.title}. ${item.place}`} width={item.w} height={item.h} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Cosa facciamo ---------- */

function Services() {
  const [active, setActive] = useState(services[0].id);
  const current = services.find((item) => item.id === active) || services[0];

  return (
    <section className="section services" id="cosa-facciamo" aria-labelledby="services-title">
      <div className="container services-grid">
        <div className="services-list">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Cosa facciamo</p>
            <h2 id="services-title">Facciamo davvero di tutto. E lo facciamo su misura.</h2>
          </div>
          <ol>
            {services.map((item, index) => (
              <li
                key={item.id}
                className={item.id === active ? "service is-active" : "service"}
                onMouseEnter={() => setActive(item.id)}
              >
                <button type="button" onClick={() => setActive(item.id)} onFocus={() => setActive(item.id)} aria-pressed={item.id === active}>
                  <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="service-name">{item.name}</span>
                </button>
                <p>{item.copy}</p>
                <img className="service-inline-photo" src={photo(item.photo, 800)} alt={item.alt} loading="lazy" width="800" height="1200" />
              </li>
            ))}
          </ol>
        </div>
        <div className="services-media" aria-hidden="true">
          {services.map((item) => (
            <img
              key={item.id}
              className={item.id === current.id ? "is-visible" : ""}
              src={photo(item.photo, 800)}
              srcSet={`${photo(item.photo, 800)} 800w, ${photo(item.photo, 1600)} 1600w`}
              sizes="40vw"
              alt=""
              loading="lazy"
              width="800"
              height="1200"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="section steps" aria-labelledby="steps-title">
      <div className="container">
        <div className="section-head section-head-wide" data-reveal>
          <p className="eyebrow">Come lavoriamo</p>
          <h2 id="steps-title">Dalla prima chiacchierata all'assistenza, un solo interlocutore.</h2>
        </div>
        <ol className="steps-list">
          {steps.map((step, index) => (
            <li key={step.title} data-reveal>
              <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Storia ---------- */

function Story() {
  return (
    <section className="section story" id="storia" aria-labelledby="story-title">
      <div className="container">
        <div className="story-intro">
          <div className="section-head" data-reveal>
            <p className="eyebrow">La nostra storia</p>
            <h2 id="story-title">Una bottega di famiglia, diventata azienda senza perdere le mani.</h2>
          </div>
          <div className="story-text" data-reveal>
            <p>
              Tutto comincia agli inizi degli anni Sessanta a Torre del Greco, con <em>L'antica falegnameria di Panariello Antonio</em>.
              Una bottega dove ogni pezzo nasceva dal legno, dal disegno e dalla pazienza.
            </p>
            <p>
              Negli anni la bottega è cresciuta: porte, infissi, blindati, scale e verande, con cantieri in Campania e anche in Belgio,
              Svizzera e Marocco. Oggi ai maestri artigiani si affiancano tecnici montatori qualificati e sempre aggiornati.
            </p>
            <p>
              Con <strong>Panariello Falegnameria Sartoriale</strong> siamo tornati alle origini: abbiamo investito in nuovi macchinari,
              anche a controllo numerico, per riportare in laboratorio il lavoro su cui l'azienda è nata. Il legno su misura.
            </p>
          </div>
        </div>

        <div className="story-gallery">
          <figure className="story-photo story-photo-main" data-reveal>
            <img src={photo("lab-banco", 800)} srcSet={`${photo("lab-banco", 800)} 800w, ${photo("lab-banco", 1600)} 1600w`} sizes="(max-width: 760px) 100vw, 40vw" alt="Un artigiano leviga un piano in legno nel laboratorio" width="800" height="1200" loading="lazy" />
          </figure>
          <figure className="story-photo story-photo-detail" data-reveal>
            <img src={photo("lab-venatura", 800)} alt="Dettaglio della venatura di un piano in legno appena levigato" width="800" height="1200" loading="lazy" />
          </figure>
          <figure className="story-photo story-photo-team" data-reveal>
            <img src={photo("lab-logo", 800)} alt="Artigiano Panariello di spalle con la felpa aziendale" width="800" height="1200" loading="lazy" />
          </figure>
        </div>

        <figure className="founder" data-reveal>
          <img className="founder-photo" src="/foto/storia-fondatore.webp" alt="Antonio Panariello, fondatore dell'azienda" width="450" height="450" loading="lazy" />
          <blockquote>
            <p>
              “Da quando ho creato questa azienda, l'unico mio intento è sempre stato quello di fornire ai clienti i migliori prodotti
              e servizi, lavorando sempre onestamente, perché l'integrità non ammette scorciatoie. Ho trasmesso questi valori ai miei figli
              ed è per questo che da oltre 60 anni le persone ci danno fiducia e si affidano a noi. Grazie di cuore.”
            </p>
          </blockquote>
          <figcaption>
            <img src="/brand/firma-antonio-panariello.png" alt="Firma di Antonio Panariello" width="386" height="31" loading="lazy" />
            <span>Antonio Panariello, fondatore</span>
          </figcaption>
        </figure>

        <p className="story-values" data-reveal>
          Materie prime certificate, vernici atossiche, prodotti con certificazioni italiane, tra le più rigide al mondo.
          E da sempre, con orgoglio, siamo impegnati nella lotta al racket.
        </p>
      </div>
    </section>
  );
}

/* ---------- Showroom ---------- */

function Showroom({ onBookVisit }) {
  return (
    <section className="section showroom" id="showroom" aria-labelledby="showroom-title">
      <div className="container showroom-grid">
        <div className="showroom-photos">
          <figure className="showroom-photo showroom-photo-main" data-reveal>
            <img src={photo("showroom-porte-coppia", 800)} srcSet={`${photo("showroom-porte-coppia", 800)} 800w, ${photo("showroom-porte-coppia", 1600)} 1600w`} sizes="(max-width: 900px) 60vw, 30vw" alt="Porte esposte nello showroom di Torre del Greco" width="800" height="1200" loading="lazy" />
          </figure>
          <figure className="showroom-photo showroom-photo-side" data-reveal>
            <img src={photo("showroom-finestra-amalfi", 800)} alt="Finestra in esposizione nello showroom" width="800" height="1200" loading="lazy" />
          </figure>
          <figure className="showroom-photo showroom-photo-small" data-reveal>
            <img src={photo("showroom-porta-diagonali", 800)} alt="Porta con lavorazione a diagonali esposta in showroom" width="800" height="1200" loading="lazy" />
          </figure>
        </div>
        <div className="showroom-copy" data-reveal>
          <p className="eyebrow">Showroom · Torre del Greco</p>
          <h2 id="showroom-title">Vieni a trovarci. <em>Prima dei prodotti, parliamo.</em></h2>
          <p className="showroom-lead">
            In showroom puoi vedere da vicino porte, finestre e finiture. Ma soprattutto puoi sederti con noi: guardiamo insieme
            misure, foto e progetto, e capiamo cosa serve davvero alla tua casa. Le scelte giuste nascono da una conversazione di persona.
          </p>
          <dl className="showroom-info">
            <div>
              <dt><MapPin size={20} aria-hidden="true" /> Indirizzo</dt>
              <dd>{company.street}<br />{company.city}</dd>
            </div>
            <div>
              <dt><Clock size={20} aria-hidden="true" /> Orari</dt>
              <dd>
                {company.hours.map((row) => (
                  <span className="hours-row" key={row.days}><span>{row.days}</span><strong>{row.time}</strong></span>
                ))}
              </dd>
            </div>
          </dl>
          <div className="showroom-actions">
            <button type="button" className="button" onClick={onBookVisit}>
              Prenota una visita <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </button>
            <a className="text-link" href={company.mapsHref} target="_blank" rel="noreferrer">
              <NavigationArrow size={17} weight="bold" aria-hidden="true" /> Indicazioni stradali
            </a>
            <a className="text-link" href={company.whatsappHref} target="_blank" rel="noreferrer">
              <WhatsappLogo size={18} weight="bold" aria-hidden="true" /> Scrivici su WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Preventivo ---------- */

function QuoteForm({ wantsVisit, setWantsVisit }) {
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [dragging, setDragging] = useState(false);
  const formRef = useRef(null);
  const fileInputRef = useRef(null);

  function pickFile(candidate) {
    setFileError("");
    if (!candidate) return;
    const isPdf = candidate.type === "application/pdf" || candidate.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setFileError("Puoi allegare solo file PDF.");
      return;
    }
    if (candidate.size > MAX_PDF_BYTES) {
      setFileError(`Il file pesa ${formatBytes(candidate.size)}: il limite è 4 MB. Per file più grandi scrivici a ${company.email}.`);
      return;
    }
    setFile(candidate);
  }

  function removeFile() {
    setFile(null);
    setFileError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function validate(data) {
    const next = {};
    if (!data.get("nome")?.trim()) next.nome = "Scrivi nome e cognome.";
    const phone = data.get("telefono")?.trim() || "";
    if (!phone) next.telefono = "Scrivi un numero di telefono.";
    else if (phone.replace(/[^\d]/g, "").length < 6) next.telefono = "Controlla il numero di telefono.";
    const email = data.get("email")?.trim() || "";
    if (!email) next.email = "Scrivi un indirizzo email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Controlla l'indirizzo email.";
    if (!data.get("messaggio")?.trim()) next.messaggio = "Raccontaci in poche righe cosa ti serve.";
    if (!data.get("privacy")) next.privacy = "Serve il consenso per poterti rispondere.";
    return next;
  }

  async function submit(event) {
    event.preventDefault();
    const form = formRef.current;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length) {
      form.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    data.delete("allegato");
    if (file) data.append("allegato", file, file.name);

    setStatus("sending");
    try {
      const response = await fetch("/api/preventivo", { method: "POST", body: data });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || "send_failed");
      setStatus("success");
      form.reset();
      setFile(null);
      setWantsVisit(false);
    } catch (error) {
      setStatus("idle");
      setServerError(error.message);
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <CheckCircle size={40} weight="duotone" aria-hidden="true" />
        <h3>Richiesta inviata.</h3>
        <p>Grazie. Abbiamo ricevuto la tua richiesta e ti ricontatteremo al più presto per parlarne insieme.</p>
        <button type="button" className="text-link" onClick={() => setStatus("idle")}>Invia un'altra richiesta</button>
      </div>
    );
  }

  const fieldError = (name) => errors[name] && <span className="field-error" id={`${name}-error`}>{errors[name]}</span>;
  const describedBy = (name) => (errors[name] ? `${name}-error` : undefined);

  return (
    <form ref={formRef} className="quote-form" onSubmit={submit} noValidate>
      <div className="field-row">
        <label className="field">
          <span>Nome e cognome</span>
          <input name="nome" autoComplete="name" aria-invalid={!!errors.nome} aria-describedby={describedBy("nome")} />
          {fieldError("nome")}
        </label>
        <label className="field">
          <span>Telefono</span>
          <input name="telefono" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={!!errors.telefono} aria-describedby={describedBy("telefono")} />
          {fieldError("telefono")}
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
          {fieldError("email")}
        </label>
        <label className="field">
          <span>Comune dell'intervento <em>facoltativo</em></span>
          <input name="comune" autoComplete="address-level2" />
        </label>
      </div>

      <fieldset className="field chips">
        <legend>Cosa ti serve? <em>anche più di una risposta</em></legend>
        <div className="chip-list">
          {requestTypes.map((type) => (
            <label className="chip" key={type}>
              <input type="checkbox" name="interessi" value={type} />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>Raccontaci il progetto</span>
        <textarea name="messaggio" rows="5" placeholder="Per esempio: una cabina armadio per la camera da letto, 2,80 m di parete, finitura in rovere chiaro." aria-invalid={!!errors.messaggio} aria-describedby={describedBy("messaggio")} />
        {fieldError("messaggio")}
      </label>

      <div className="field">
        <span id="allegato-label">Hai già un progetto? Allegalo <em>PDF, massimo 4 MB</em></span>
        {file ? (
          <div className="file-chip">
            <FilePdf size={28} weight="duotone" aria-hidden="true" />
            <span className="file-name">{file.name}<small>{formatBytes(file.size)}</small></span>
            <button type="button" onClick={removeFile} aria-label={`Rimuovi ${file.name}`}><Trash size={20} /></button>
          </div>
        ) : (
          <label
            className={dragging ? "dropzone is-dragging" : "dropzone"}
            onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => { event.preventDefault(); setDragging(false); pickFile(event.dataTransfer.files[0]); }}
          >
            <input
              ref={fileInputRef}
              type="file"
              name="allegato"
              accept="application/pdf,.pdf"
              aria-labelledby="allegato-label"
              onChange={(event) => pickFile(event.target.files[0])}
            />
            <Paperclip size={22} aria-hidden="true" />
            <span><strong>Scegli un file</strong> o trascinalo qui. Planimetria, progetto dell'architetto, schizzo con le misure.</span>
          </label>
        )}
        {fileError && <span className="field-error" role="alert">{fileError}</span>}
      </div>

      <label className="check">
        <input type="checkbox" name="visita" checked={wantsVisit} onChange={(event) => setWantsVisit(event.target.checked)} />
        <span>Vorrei fissare un incontro in showroom</span>
      </label>

      <fieldset className="field contact-pref">
        <legend>Come preferisci essere ricontattato?</legend>
        <div className="radio-list">
          {["Telefono", "WhatsApp", "Email"].map((option, index) => (
            <label className="radio" key={option}>
              <input type="radio" name="contatto" value={option} defaultChecked={index === 0} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="honeypot" aria-hidden="true">
        <label>Azienda <input name="azienda" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="check">
        <input type="checkbox" name="privacy" value="si" aria-invalid={!!errors.privacy} aria-describedby={describedBy("privacy")} />
        <span>
          Ho letto l'<a href="/privacy.html" target="_blank" rel="noreferrer">informativa privacy</a> e acconsento al trattamento dei miei dati
          per ricevere una risposta.
        </span>
      </label>
      {fieldError("privacy")}

      {serverError && (
        <div className="form-alert" role="alert">
          <WarningCircle size={22} weight="duotone" aria-hidden="true" />
          <p>
            {serverError === "file_too_large"
              ? "Il PDF è troppo pesante. Riprova con un file sotto i 4 MB, oppure mandacelo direttamente:"
              : serverError === "not_pdf"
                ? "Il file allegato non sembra un PDF valido. Prova a esportarlo di nuovo, oppure mandacelo direttamente:"
                : "Non siamo riusciti a inviare la richiesta. Riprova tra poco, oppure scrivici direttamente:"}{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a> · <a href={company.whatsappHref} target="_blank" rel="noreferrer">WhatsApp {company.whatsapp}</a>
          </p>
        </div>
      )}

      <button className="button button-large" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Invio in corso…" : "Invia la richiesta"}
        {status !== "sending" && <ArrowRight size={18} weight="bold" aria-hidden="true" />}
      </button>
    </form>
  );
}

function Quote({ wantsVisit, setWantsVisit }) {
  return (
    <section className="section quote" id="preventivo" aria-labelledby="quote-title">
      <div className="container quote-grid">
        <div className="quote-copy" data-reveal>
          <p className="eyebrow">Preventivo gratuito</p>
          <h2 id="quote-title">Raccontaci la tua idea.</h2>
          <p>
            Bastano poche righe. Se hai già una planimetria o il progetto del tuo architetto, allegalo: ci aiuta a capire subito spazi
            e misure. Ti ricontattiamo noi, e se vuoi fissiamo un incontro in showroom.
          </p>
          <ul className="quote-contacts">
            <li><a href={company.phoneHref}><Phone size={20} aria-hidden="true" /> {company.phone}</a></li>
            <li><a href={company.whatsappHref} target="_blank" rel="noreferrer"><WhatsappLogo size={20} aria-hidden="true" /> {company.whatsapp}</a></li>
            <li><a href={`mailto:${company.email}`}><EnvelopeSimple size={20} aria-hidden="true" /> {company.email}</a></li>
          </ul>
        </div>
        <div data-reveal>
          <QuoteForm wantsVisit={wantsVisit} setWantsVisit={setWantsVisit} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Marchi, lavora con noi, footer ---------- */

function Brands() {
  return (
    <section className="brands" aria-labelledby="brands-title">
      <div className="container">
        <h2 id="brands-title" className="brands-title">Lavoriamo con marchi selezionati</h2>
        <ul className="brand-wall">
          {brands.map(([src, name]) => (
            <li key={name}><img src={src} alt={name} loading="lazy" /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Careers() {
  return (
    <section className="careers" aria-labelledby="careers-title">
      <div className="container careers-inner">
        <div>
          <h2 id="careers-title">Vuoi lavorare con noi?</h2>
          <p>Cerchiamo persone precise e curiose, che amano il lavoro fatto bene. Mandaci il tuo curriculum.</p>
        </div>
        <a className="button button-outline" href={`mailto:${company.email}?subject=${encodeURIComponent("Candidatura dal sito")}`}>
          Invia la candidatura <ArrowRight size={18} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  const socials = [
    [company.socials.instagram, "Instagram", InstagramLogo],
    [company.socials.facebook, "Facebook", FacebookLogo],
    [company.socials.tiktok, "TikTok", TiktokLogo],
    [company.socials.linkedin, "LinkedIn", LinkedinLogo],
    [company.whatsappHref, "WhatsApp", WhatsappLogo],
  ];
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/brand/logo-panariello-bianco.png" alt="Panariello Falegnameria Sartoriale" width="640" height="275" loading="lazy" />
          <p>I tuoi desideri nelle nostre mani.</p>
        </div>
        <div className="footer-col">
          <h2>Showroom</h2>
          <p>{company.street}<br />{company.city}</p>
          <a href={company.mapsHref} target="_blank" rel="noreferrer">Indicazioni stradali</a>
        </div>
        <div className="footer-col">
          <h2>Contatti</h2>
          <a href={company.phoneHref}>{company.phone}</a>
          <a href={company.whatsappHref} target="_blank" rel="noreferrer">WhatsApp {company.whatsapp}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
        <div className="footer-col">
          <h2>Seguici</h2>
          <div className="socials">
            {socials.map(([href, label, Icon]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={22} /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-legal">
        <p>{company.legalName} · P.IVA {company.vat}</p>
        <p><a href="/privacy.html">Informativa privacy</a> · © {new Date().getFullYear()} Panariello</p>
      </div>
    </footer>
  );
}

/* ---------- App ---------- */

export default function App() {
  const [active, setActive] = useState("");
  const [lightbox, setLightbox] = useState(null);
  const [wantsVisit, setWantsVisit] = useState(false);
  const lastTrigger = useRef(null);

  const openLightbox = useCallback((list, index, trigger) => {
    lastTrigger.current = trigger;
    setLightbox({ list, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    lastTrigger.current?.focus();
  }, []);

  const moveLightbox = useCallback((step) => {
    setLightbox((current) => current && { ...current, index: (current.index + step + current.list.length) % current.list.length });
  }, []);

  function bookVisit() {
    setWantsVisit(true);
    scrollToId("preventivo");
  }

  // Link diretti a una sezione (es. /#preventivo): la pagina è disegnata da React, quindi scorriamo noi.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  // Evidenzia nel menu la sezione visibile.
  useEffect(() => {
    // Il form non è nel menu: quando è in vista nessuna voce resta evidenziata.
    const sections = [...NAV.map((item) => item.id), "preventivo"].map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Comparsa morbida degli elementi allo scorrimento.
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const targets = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((target) => {
      target.classList.add("will-reveal");
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenuto">Vai al contenuto</a>
      <Header active={active} />
      <main id="contenuto">
        <span id="top" />
        <Hero />
        <Facts />
        <Works onOpen={openLightbox} />
        <Feature onOpen={openLightbox} />
        <Services />
        <Steps />
        <Story />
        <Showroom onBookVisit={bookVisit} />
        <Quote wantsVisit={wantsVisit} setWantsVisit={setWantsVisit} />
        <Brands />
        <Careers />
      </main>
      <Footer />
      {lightbox && <Lightbox list={lightbox.list} index={lightbox.index} onClose={closeLightbox} onMove={moveLightbox} />}
    </>
  );
}
