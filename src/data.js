// Contenuti del sito. I testi sono bozze da rivedere con il cliente.

export const company = {
  name: "Panariello Falegnameria Sartoriale",
  legalName: "Panariello Produzioni di Panariello Francesco S.a.s.",
  vat: "06249231215",
  street: "Via Circumvallazione, 193",
  city: "80059 Torre del Greco (NA)",
  phone: "081 362 5662",
  phoneHref: "tel:+390813625662",
  whatsapp: "379 211 0814",
  whatsappHref: "https://wa.me/393792110814",
  email: "info@panariello.com",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Via+Circumvallazione+193+Torre+del+Greco",
  hours: [
    { days: "Lunedì, martedì e giovedì", time: "9:30 – 12:30 · 16:30 – 19:30" },
    { days: "Mercoledì, venerdì e sabato mattina", time: "Su appuntamento" },
  ],
  socials: {
    facebook: "https://www.facebook.com/PanarielloFalegnameria/",
    instagram: "https://www.instagram.com/panariello_produzioni/",
    linkedin: "https://it.linkedin.com/company/panariello-falegnameria-sartoriale",
    tiktok: "https://www.tiktok.com/@panariello_produzioni",
  },
};

export const categories = [
  { id: "tutti", label: "Tutti" },
  { id: "arredamento", label: "Arredamento su misura" },
  { id: "porte", label: "Porte e scorrevoli" },
  { id: "finestre", label: "Finestre e infissi" },
  { id: "blindati", label: "Porte blindate" },
];

const VOMERO = "Appartamento al Vomero, Napoli";
const VILLA = "Villa storica, Sant'Agata de' Goti";
const SHOWROOM = "Showroom di Torre del Greco";
const MERCATO = "Mercato dei Fiori";
const CASA = "Abitazione privata";

// w e h sono le misure della versione da 800 px: servono a evitare salti di layout.
const portrait = { w: 800, h: 1200 };
const square = { w: 800, h: 780 };

export const works = [
  { slug: "vomero-camera-ragazzi", ...portrait, cats: ["arredamento"], title: "Camera ragazzi con testiera imbottita", place: VOMERO },
  { slug: "villa-porta-oro", ...square, cats: ["porte"], title: "Porta laccata con filetti in oro", place: VILLA },
  { slug: "showroom-porta-rovere-noce", ...portrait, cats: ["porte"], title: "Porta in rovere con inserti in noce", place: SHOWROOM },
  { slug: "vomero-armadio-rosso", ...portrait, cats: ["arredamento"], title: "Armadio laccato rosso a tutta altezza", place: VOMERO },
  { slug: "scorrevole-vetro-cucina", ...portrait, cats: ["porte"], title: "Scorrevole in vetro tra cucina e ingresso", place: CASA },
  { slug: "ciaramella-finestra", ...square, cats: ["finestre"], title: "Finestra bianca con maniglia in ottone", place: CASA },
  { slug: "vomero-scrivania", ...portrait, cats: ["arredamento"], title: "Scrivania con cassettiera e mensole", place: VOMERO },
  { slug: "villani-blindato", ...portrait, cats: ["blindati"], title: "Porta blindata con pannello laccato", place: CASA },
  { slug: "ingresso-boiserie", ...square, cats: ["arredamento"], title: "Ingresso con boiserie a doghe e consolle", place: CASA },
  { slug: "showroom-porta-diagonali", ...portrait, cats: ["porte"], title: "Porta laccata con incisioni diagonali", place: SHOWROOM },
  { slug: "vomero-testiera-led", ...portrait, cats: ["arredamento"], title: "Testiera a doghe con luce indiretta", place: VOMERO },
  { slug: "villa-salone", ...square, cats: ["finestre", "porte"], title: "Infissi e porte su disegno originale", place: VILLA },
  { slug: "villani-maniglia-oro", ...portrait, cats: ["porte"], title: "Dettaglio: maniglia in ottone satinato", place: CASA },
  { slug: "mercato-fiori-porte", ...square, cats: ["porte"], title: "Porte per i servizi, laccate verde bosco", place: MERCATO },
  { slug: "villani-portafinestra", ...portrait, cats: ["finestre"], title: "Portafinestra sul balcone", place: CASA },
  { slug: "vomero-cabina-armadio", ...portrait, cats: ["arredamento"], title: "Cabina armadio con luce integrata", place: VOMERO },
  { slug: "ciaramella-soggiorno", ...square, cats: ["porte"], title: "Porta laccata bianca nel soggiorno", place: CASA },
  { slug: "showroom-maniglia-nera", ...portrait, cats: ["porte"], title: "Essenza di rovere e maniglia nera", place: SHOWROOM },
  { slug: "vomero-cassapanca", ...portrait, cats: ["arredamento"], title: "Cassapanca contenitore sotto la finestra", place: VOMERO },
  { slug: "didonna-portafinestra", ...square, cats: ["finestre"], title: "Portafinestra con vista sulla città", place: CASA },
  { slug: "villani-porta-pannelli", ...portrait, cats: ["porte"], title: "Porta a pannelli laccata bianca", place: CASA },
  { slug: "scorrevole-fume", ...portrait, cats: ["porte"], title: "Scorrevole in vetro fumé con telaio nero", place: CASA },
  { slug: "mercato-fiori-antipanico", ...square, cats: ["porte"], title: "Porte antipanico con vetro decorato", place: MERCATO },
  { slug: "vomero-libreria", ...portrait, cats: ["arredamento"], title: "Mensole a parete per la cameretta", place: VOMERO },
  { slug: "villani-blindato-esterno", ...portrait, cats: ["blindati"], title: "Blindato con chiusura multipunto", place: CASA },
  { slug: "triclino-scorrevole", ...square, cats: ["porte"], title: "Scorrevoli in legno con vetri satinati", place: CASA },
  { slug: "vomero-armadio-rovere", ...portrait, cats: ["arredamento"], title: "Armadio in essenza di rovere", place: VOMERO },
  { slug: "villani-maniglia-leva", ...portrait, cats: ["porte"], title: "Maniglia in ottone su porta laccata", place: CASA },
  { slug: "ciaramella-cucina", ...square, cats: ["finestre"], title: "Finestra della cucina", place: CASA },
  { slug: "vomero-armadio-grigio", ...portrait, cats: ["arredamento"], title: "Armadio a tutta altezza, laccato grigio", place: VOMERO },
  { slug: "villani-finestra", ...portrait, cats: ["finestre"], title: "Finestra con maniglia in ottone", place: CASA },
  { slug: "mercato-fiori-gialla", ...square, cats: ["porte"], title: "Porte colorate per uno spazio pubblico", place: MERCATO },
  { slug: "villani-porta-poltrona", ...portrait, cats: ["porte"], title: "Porta della camera da letto", place: CASA },
  { slug: "vomero-ante-rosse", ...portrait, cats: ["arredamento"], title: "Ante laccate rosse, maniglie lunghe", place: VOMERO },
  { slug: "showroom-porta-intarsio", ...portrait, cats: ["porte"], title: "Porta con intarsio in noce", place: SHOWROOM },
];

export const heroPhotos = [
  { slug: "villa-porta-oro", alt: "Porta laccata con filetti in oro in una villa storica" },
  { slug: "vomero-camera-ragazzi", alt: "Camera ragazzi su misura con testiera imbottita blu" },
  { slug: "showroom-porta-intarsio", alt: "Porta in rovere con intarsio in noce" },
  { slug: "vomero-armadio-rosso", alt: "Armadio su misura laccato rosso" },
];

export const services = [
  {
    id: "arredamento",
    name: "Arredamento su misura",
    copy: "Cucine, armadi e cabine armadio, librerie, boiserie, camerette. Disegnati sul tuo spazio e costruiti nel nostro laboratorio, anche con macchine a controllo numerico.",
    photo: "vomero-cabina-armadio",
    alt: "Cabina armadio su misura con luce integrata",
  },
  {
    id: "porte",
    name: "Porte interne e scorrevoli",
    copy: "Porte in listellare di legno, laccate o in essenza, battenti o scorrevoli, con cornici e telai coordinati. Vernici atossiche, conformi alle normative.",
    photo: "showroom-porta-rovere-noce",
    alt: "Porta in rovere con inserti in noce",
  },
  {
    id: "finestre",
    name: "Finestre e infissi",
    copy: "Serramenti in legno, legno-alluminio e negli altri materiali più adatti alla casa. Prestazioni termo-acustiche conformi alla normativa: meno spifferi, meno rumore, più comfort.",
    photo: "villani-portafinestra",
    alt: "Portafinestra bianca su un balcone",
  },
  {
    id: "blindati",
    name: "Porte blindate",
    copy: "Corazza in acciaio su telaio ancorato alla muratura, cilindro europeo e chiusura multipunto. Anche in versione smart: apertura da smartphone, tastiera, tessera o impronta.",
    photo: "villani-blindato",
    alt: "Porta blindata con pannello laccato bianco",
  },
  {
    id: "scale",
    name: "Scale e verande",
    copy: "Scale pensate come parte della casa, con vani libreria o deposito ricavati nella struttura. Verande e porticati in legno o alluminio per vivere anche l'esterno.",
    photo: "lab-banco",
    alt: "Lavorazione del legno nel laboratorio Panariello",
  },
];

export const steps = [
  { title: "Ci incontriamo in showroom", copy: "Ci sediamo e ascoltiamo: cosa ti serve, come vivi la casa, che tempi hai. Porta foto, misure o il progetto del tuo architetto." },
  { title: "Sopralluogo e misure", copy: "Ogni lavoro parte da un sopralluogo. Misure esatte sono la base di un montaggio impeccabile, che dura nel tempo." },
  { title: "Progetto", copy: "Scegliamo insieme forme, materiali, colori e finiture, fino al dettaglio della maniglia." },
  { title: "Produzione in laboratorio", copy: "Mani esperte e macchinari a controllo numerico. Solo materie prime certificate e vernici atossiche." },
  { title: "Posa", copy: "Montatori qualificati e sempre aggiornati, attenti alla casa e ai tempi concordati." },
  { title: "Assistenza", copy: "Interveniamo entro 48 ore dalla richiesta. Nei primi 12 mesi facciamo due controlli gratuiti." },
];

export const brands = [
  ["/marchi/nurith.png", "Nurith"],
  ["/marchi/anger.png", "Anger"],
  ["/marchi/isolcasa.png", "Isolcasa"],
  ["/marchi/shstyle.png", "SH Style House"],
  ["/marchi/flessya.png", "Flessya"],
  ["/marchi/mrart.png", "MR Art Design"],
  ["/marchi/okey.png", "Okey"],
  ["/marchi/claf.png", "Claf"],
];

export const requestTypes = [
  "Arredamento su misura",
  "Porte interne",
  "Finestre e infissi",
  "Porta blindata",
  "Scale o verande",
  "Altro",
];

export function photo(slug, size = 800) {
  return `/foto/${slug}-${size}.webp`;
}
