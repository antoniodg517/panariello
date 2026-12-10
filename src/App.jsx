import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  CaretLeft,
  CaretRight,
  Check,
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  List,
  MapPin,
  Moon,
  Palette,
  Phone,
  Play,
  Ruler,
  ShieldCheck,
  Sparkle,
  Sun,
  TreeEvergreen,
  TiktokLogo,
  Wrench,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";

const products = [
  { name: "Arredamenti", image: "/assets/arredamenti.jpg", copy: "Spazi pensati intorno a chi li vive, dal disegno al montaggio." },
  { name: "Porte blindate", image: "/assets/blindati.jpg", copy: "Sicurezza e presenza architettonica in un unico elemento." },
  { name: "Finestre", image: "/assets/finestre.jpg", copy: "Prestazioni, luce e comfort con finiture coordinate alla casa." },
  { name: "Porte", image: "/assets/porte.jpg", copy: "Passaggi su misura che danno ritmo e carattere agli interni." },
  { name: "Scale", image: "/assets/scale.jpg", copy: "Strutture funzionali, leggere alla vista e precise nei dettagli." },
  { name: "Verande", image: "/assets/verande.jpg", copy: "Nuovi ambienti da vivere, progettati per dialogare con l'esterno." },
];

const gallery = [
  { src: "/assets/gallery-1.jpg", alt: "Interno realizzato dalla falegnameria Panariello" },
  { src: "/assets/gallery-2.jpg", alt: "Arredo su misura Panariello" },
  { src: "/assets/gallery-3.jpg", alt: "Dettaglio di una realizzazione in legno" },
  { src: "/assets/gallery-4.jpg", alt: "Ambiente arredato da Panariello" },
];

const clientLogos = [
  ["/assets/client-nurith-transparent.png", "Nurith"],
  ["/assets/client-anger-transparent.png", "Anger"],
  ["/assets/client-isolcasa-transparent.png", "Isolcasa"],
  ["/assets/client-shstyle-transparent.png", "SH Style House"],
  ["/assets/client-flessya-transparent.png", "Flessya"],
  ["/assets/client-mrart-transparent.png", "MR Art Design"],
  ["/assets/client-okey-transparent.png", "Okey"],
  ["/assets/client-claf-transparent.png", "Claf"],
];

const materials = [
  {
    id: "rovere",
    name: "Rovere naturale",
    tone: "#b58c5b",
    image: "/assets/gallery-1.jpg",
    copy: "Luminoso e materico, lascia leggere il disegno autentico del legno.",
  },
  {
    id: "noce",
    name: "Noce profondo",
    tone: "#654432",
    image: "/assets/gallery-2.jpg",
    copy: "Caldo e deciso, aggiunge profondità agli ambienti più essenziali.",
  },
  {
    id: "verde",
    name: "Verde bosco",
    tone: "#365b45",
    image: "/assets/gallery-4.jpg",
    copy: "Una finitura contemporanea che valorizza geometrie e dettagli sartoriali.",
  },
];

function DemoForm({ kind = "contact" }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setError("Controlla i campi obbligatori e riprova.");
      form.reportValidity();
      return;
    }
    setError("");
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 850));
    setStatus("success");
    form.reset();
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <Check size={28} weight="bold" />
        <h3>Messaggio pronto.</h3>
        <p>Questa è una conferma dimostrativa. Nel sito finale collegheremo il form alla casella aziendale.</p>
        <button className="text-button" type="button" onClick={() => setStatus("idle")}>Invia un altro messaggio</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field-row">
        <label>
          Nome e cognome
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        {kind === "career" ? "Ruolo di interesse" : "Oggetto"}
        <input name="subject" required />
      </label>
      <label>
        Messaggio
        <textarea name="message" rows="4" required />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-dark" disabled={status === "loading"} type="submit">
        {status === "loading" ? "Preparazione..." : kind === "career" ? "Invia candidatura" : "Invia richiesta"}
        {status !== "loading" && <ArrowRight size={18} weight="bold" />}
      </button>
      <p className="form-note">Demo prototipo: nessun dato viene trasmesso.</p>
    </form>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("panariello-theme") || "light");
  const [activeImage, setActiveImage] = useState(null);
  const [cookieVisible, setCookieVisible] = useState(true);
  const [materialId, setMaterialId] = useState("rovere");
  const [productSlide, setProductSlide] = useState(0);
  const [isNarrow, setIsNarrow] = useState(() => window.matchMedia("(max-width: 820px)").matches);
  const productViewport = useRef(null);

  const activeIndex = useMemo(() => gallery.findIndex((item) => item.src === activeImage), [activeImage]);
  const activeMaterial = useMemo(() => materials.find((item) => item.id === materialId) || materials[0], [materialId]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("panariello-theme", theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 820px)");
    function updateLayout(event) {
      setIsNarrow(event.matches);
      setProductSlide(0);
      productViewport.current?.scrollTo({ left: 0, behavior: "instant" });
    }
    media.addEventListener("change", updateLayout);
    return () => media.removeEventListener("change", updateLayout);
  }, []);

  useEffect(() => {
    if (!activeImage) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowRight") setActiveImage(gallery[(activeIndex + 1) % gallery.length].src);
      if (event.key === "ArrowLeft") setActiveImage(gallery[(activeIndex - 1 + gallery.length) % gallery.length].src);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeImage, activeIndex]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const targets = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 },
    );
    targets.forEach((target) => {
      target.classList.add("will-reveal");
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  function goToProductSlide(nextIndex) {
    const maxSlide = products.length - (isNarrow ? 1 : 2);
    const clamped = Math.max(0, Math.min(nextIndex, maxSlide));
    setProductSlide(clamped);
    const card = productViewport.current?.querySelectorAll(".product-card")[clamped];
    if (card && productViewport.current) {
      productViewport.current.scrollTo({
        left: card.offsetLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Panariello, torna alla home">
          <img src="/assets/logo-original.png" alt="Panariello Falegnameria Sartoriale" />
        </a>
        <nav className={menuOpen ? "nav is-open" : "nav"} aria-label="Navigazione principale">
          <a href="#azienda" onClick={closeMenu}>Azienda</a>
          <a href="#prodotti" onClick={closeMenu}>Prodotti</a>
          <a href="#servizi" onClick={closeMenu}>Servizi</a>
          <a href="#lavori" onClick={closeMenu}>Lavori</a>
          <a href="#contatti" onClick={closeMenu}>Contatti</a>
          <a href="#lavora-con-noi" onClick={closeMenu}>Candidature</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label="Cambia tema">
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <a className="button button-small" href="#contatti">Richiedi consulenza</a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Chiudi menu" : "Apri menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={24} /> : <List size={24} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <img className="hero-image" src="/assets/hero-carpenter-natural.png" alt="Falegname al lavoro su un mobile in rovere" />
          <div className="hero-shade" />
          <div className="hero-content reveal">
            <p className="eyebrow">Falegnameria sartoriale dal 1960</p>
            <h1>Il legno prende la forma della tua idea.</h1>
            <p>Progettiamo e realizziamo arredi, infissi e soluzioni su misura con precisione artigiana.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#contatti">Richiedi consulenza <ArrowRight size={19} weight="bold" /></a>
              <a className="ghost-link" href="#prodotti">Scopri i prodotti <ArrowRight size={18} /></a>
            </div>
          </div>
        </section>

        <section className="intro section" id="azienda" data-reveal="up">
          <div className="intro-lead">
            <span className="big-number">60+</span>
            <span>anni di esperienza tramandata</span>
            <span className="heritage-mark"><TreeEvergreen size={19} weight="duotone" /> Dal 1960</span>
          </div>
          <div className="intro-copy">
            <h2>Tradizione di famiglia, precisione contemporanea.</h2>
            <p>Panariello è la naturale evoluzione dell'Antica Falegnameria di Panariello Antonio, fondata agli inizi degli anni Sessanta.</p>
          </div>
          <div className="intro-note">
            <ShieldCheck size={26} weight="duotone" />
            <p>Materiali selezionati, tecnologie aggiornate e rispetto delle normative nazionali e internazionali.</p>
          </div>
        </section>

        <div className="craft-marquee" aria-label="Soluzioni Panariello">
          <div className="craft-marquee-track">
            {[0, 1].map((group) => (
              <div className="craft-marquee-group" aria-hidden={group === 1} key={group}>
                <span>Arredi su misura</span><Ruler size={20} />
                <span>Infissi</span><Ruler size={20} />
                <span>Porte</span><Ruler size={20} />
                <span>Scale</span><Ruler size={20} />
                <span>Verande</span><Ruler size={20} />
                <span>Assistenza</span><Ruler size={20} />
              </div>
            ))}
          </div>
        </div>

        <section className="section products" id="prodotti">
          <div className="section-heading" data-reveal="up">
            <p className="eyebrow">Collezioni e soluzioni</p>
            <h2>Ogni spazio ha una misura precisa.</h2>
            <p>Sei famiglie di prodotto, un solo metodo: ascolto, progetto e realizzazione curata fino alla posa.</p>
          </div>
          <div className="product-carousel" data-reveal="up">
            <div className="product-carousel-toolbar">
              <p aria-live="polite"><strong>{String(productSlide + 1).padStart(2, "0")}</strong> / {String(products.length).padStart(2, "0")}</p>
              <div className="carousel-buttons">
                <button type="button" onClick={() => goToProductSlide(productSlide - 1)} disabled={productSlide === 0} aria-label="Prodotti precedenti"><CaretLeft size={22} /></button>
                <button type="button" onClick={() => goToProductSlide(productSlide + 1)} disabled={productSlide === products.length - (isNarrow ? 1 : 2)} aria-label="Prodotti successivi"><CaretRight size={22} /></button>
              </div>
            </div>
            <div className="product-carousel-viewport" ref={productViewport}>
              <div className="product-carousel-track">
                {products.map((product) => (
                  <article className="product-card" key={product.name}>
                    <img src={product.image} alt={`${product.name} Panariello`} loading="lazy" />
                    <div className="product-overlay" />
                    <div className="product-copy">
                      <h3>{product.name}</h3>
                      <p>{product.copy}</p>
                      <a href="#contatti" aria-label={`Richiedi informazioni su ${product.name}`}>Informazioni <ArrowRight size={17} /></a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="services section" id="servizi">
          <div className="services-intro" data-reveal="left">
            <h2>Dal primo segno alla posa.</h2>
            <p>Un interlocutore unico accompagna ogni commessa, dalla verifica degli spazi all'assistenza dopo l'installazione.</p>
          </div>
          <div className="service-list">
            <article data-reveal="up">
              <Ruler size={28} weight="duotone" />
              <div><h3>Progettazione</h3><p>Rilievo, studio delle proporzioni e scelta di materiali, aperture e finiture.</p></div>
            </article>
            <article data-reveal="up">
              <Wrench size={28} weight="duotone" />
              <div><h3>Installazione</h3><p>Posa accurata, coordinamento in cantiere e rispetto degli ambienti.</p></div>
            </article>
            <article data-reveal="up">
              <ShieldCheck size={28} weight="duotone" />
              <div><h3>Assistenza</h3><p>Supporto puntuale per mantenere prestazioni e bellezza nel tempo.</p></div>
            </article>
          </div>
        </section>

        <section className="story section">
          <div className="story-media">
            <img src="/assets/gallery-3.jpg" alt="Lavorazione artigianale in falegnameria" loading="lazy" />
            <a className="play-button" href="https://www.youtube.com/watch?v=ik10IOk2pfk" target="_blank" rel="noreferrer" aria-label="Guarda il video della falegnameria su YouTube">
              <Play size={24} weight="fill" />
            </a>
          </div>
          <blockquote data-reveal="right">
            <p>“L'integrità non ammette scorciatoie. È questo il valore che da oltre sessant'anni guida il nostro lavoro e la fiducia dei clienti.”</p>
            <footer>Panariello Antonio<br /><span>Fondatore</span></footer>
          </blockquote>
        </section>

        <section className="materials-lab section">
          <div className="materials-copy" data-reveal="left">
            <div className="materials-icon"><Sparkle size={26} weight="duotone" /></div>
            <h2>Il dettaglio cambia il carattere.</h2>
            <p>Una piccola anteprima interattiva per raccontare come materia e colore trasformano la stessa idea progettuale.</p>
            <div className="material-options" role="group" aria-label="Scegli una finitura">
              {materials.map((material) => (
                <button
                  className={material.id === materialId ? "material-option is-active" : "material-option"}
                  key={material.id}
                  type="button"
                  onClick={() => setMaterialId(material.id)}
                  aria-pressed={material.id === materialId}
                >
                  <span className="material-swatch" style={{ background: material.tone }} />
                  {material.name}
                </button>
              ))}
            </div>
          </div>
          <div className="material-preview" data-reveal="right">
            <div className="material-image-frame" key={activeMaterial.id}>
              <img src={activeMaterial.image} alt={`Anteprima finitura ${activeMaterial.name}`} />
              <div className={`material-tint tint-${activeMaterial.id}`} />
            </div>
            <div className="material-caption">
              <Palette size={21} weight="duotone" />
              <div><strong>{activeMaterial.name}</strong><span>{activeMaterial.copy}</span></div>
            </div>
          </div>
        </section>

        <section className="gallery-section section" id="lavori">
          <div className="section-heading compact" data-reveal="up">
            <h2>Dentro i nostri lavori.</h2>
            <p>Dettagli, materiali e ambienti realizzati per durare e appartenere davvero allo spazio.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <button className={`gallery-item gallery-item-${index + 1}`} key={item.src} onClick={() => setActiveImage(item.src)} aria-label={`Apri immagine ${index + 1}`} data-reveal="up">
                <img src={item.src} alt={item.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </section>

        <section className="partners section" id="partners">
          <div className="certification-panel" data-reveal="up">
            <div>
              <p className="eyebrow">Qualità verificabile</p>
              <h2>Certificazioni e partner.</h2>
              <p>Standard, sistemi e collaborazioni selezionate accompagnano la qualità della produzione.</p>
            </div>
            <img src="/assets/certificazioni-transparent.png" alt="Certificazioni Panariello" loading="lazy" />
          </div>
          <div className="logo-wall" aria-label="Clienti e partner" data-reveal="up">
            {clientLogos.map(([src, alt]) => <img src={src} alt={alt} key={alt} loading="lazy" />)}
          </div>
        </section>

        <section className="contact section" id="contatti">
          <div className="contact-copy" data-reveal="left">
            <p className="eyebrow">Showroom e contatti</p>
            <h2>Partiamo dal tuo spazio.</h2>
            <p>Raccontaci il progetto. Ti ricontatteremo per fissare una consulenza in showroom o un sopralluogo.</p>
            <div className="contact-list">
              <a href="https://maps.google.com/?q=Via+Circumvallazione+193+Torre+del+Greco" target="_blank" rel="noreferrer"><MapPin size={22} />Via Circumvallazione, 193<br />80059 Torre del Greco (NA)</a>
              <a href="tel:+390813625662"><Phone size={22} />081 362 5662</a>
              <a href="https://wa.me/393792110814" target="_blank" rel="noreferrer"><WhatsappLogo size={22} />379 211 0814</a>
              <a href="mailto:info@panariello.com"><EnvelopeSimple size={22} />info@panariello.com</a>
            </div>
            <div className="hours">
              <strong>Orari di apertura</strong>
              <span>Lunedì - venerdì: 09:30-12:30, 16:30-19:30</span>
              <span>Sabato: su appuntamento</span>
            </div>
          </div>
          <div data-reveal="right"><DemoForm /></div>
        </section>

        <section className="career section" id="lavora-con-noi">
          <div className="career-copy" data-reveal="left">
            <Briefcase size={34} weight="duotone" />
            <h2>Entra nella nostra squadra.</h2>
            <p>Cerchiamo persone precise, curiose e attente al valore del lavoro ben fatto.</p>
          </div>
          <div data-reveal="right"><DemoForm kind="career" /></div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <img src="/assets/logo-original.png" alt="Panariello Falegnameria Sartoriale" />
          <p>Panariello Produzioni S.a.s. di Panariello Vincenzo<br />P.IVA 06249231215</p>
        </div>
        <div className="socials" aria-label="Canali social">
          <a href="https://www.facebook.com/PanarielloFalegnameria/" target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookLogo size={22} /></a>
          <a href="https://www.instagram.com/panariello_produzioni/" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramLogo size={22} /></a>
          <a href="https://it.linkedin.com/company/panariello-falegnameria-sartoriale" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinLogo size={22} /></a>
          <a href="https://www.tiktok.com/@panariello_produzioni" target="_blank" rel="noreferrer" aria-label="TikTok"><TiktokLogo size={22} /></a>
          <a href="https://wa.me/393792110814" target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsappLogo size={22} /></a>
        </div>
        <div className="footer-links">
          <a href="https://www.panariello.com/index.php/component/sppagebuilder/5-informativa-privacy" target="_blank" rel="noreferrer">Informativa privacy</a>
          <span>© 2026 Panariello</span>
        </div>
      </footer>

      {activeImage && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galleria lavori">
          <button className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Chiudi"><X size={24} /></button>
          <button className="lightbox-nav previous" onClick={() => setActiveImage(gallery[(activeIndex - 1 + gallery.length) % gallery.length].src)} aria-label="Immagine precedente"><CaretLeft size={28} /></button>
          <img src={activeImage} alt={gallery[activeIndex]?.alt || "Lavoro Panariello"} />
          <button className="lightbox-nav next" onClick={() => setActiveImage(gallery[(activeIndex + 1) % gallery.length].src)} aria-label="Immagine successiva"><CaretRight size={28} /></button>
        </div>
      )}

      {cookieVisible && (
        <aside className="cookie" aria-label="Informativa cookie">
          <p>Questo prototipo usa solo preferenze locali per il tema. Consulta l'<a href="https://www.panariello.com/index.php/component/sppagebuilder/5-informativa-privacy" target="_blank" rel="noreferrer">informativa privacy</a>.</p>
          <button className="button button-dark button-small" onClick={() => setCookieVisible(false)}>Ho capito</button>
        </aside>
      )}
    </>
  );
}

export default App;
