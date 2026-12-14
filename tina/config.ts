import { defineConfig, type Collection, type TinaField } from "tinacms";

/*
 * The admin for lawai.ch – open /admin.
 *
 * Every page is one document (content/data/*.json). Opening a page in the admin shows
 * the real website next to the form: changes appear live while typing, and clicking
 * a text or photo in the preview jumps to its field.
 *
 * Saving commits the change to GitHub; Vercel / Netlify then rebuilds the site (1–2 min).
 */

const branch =
  process.env.TINA_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || "main";

/* ── Field helpers ─────────────────────────────────────────────────────── */

type Validate = (value: string | undefined) => string | undefined;

type TextOptions = {
  description?: string;
  /** Multi-line text box */
  long?: boolean;
  required?: boolean;
  validate?: Validate;
};

const text = (name: string, label: string, options: TextOptions = {}) =>
  ({
    type: "string",
    name,
    label,
    description: options.description,
    ui: {
      ...(options.long && { component: "textarea" }),
      validate: (value: string | undefined) => {
        if (options.required && !value?.trim()) return "Bitte ausfüllen";
        return options.validate?.(value);
      },
    },
  }) as TinaField;

/** A list of texts, e.g. paragraphs. Each entry is its own box. */
const textList = (name: string, label: string, description?: string) =>
  ({
    type: "string",
    name,
    label,
    description,
    list: true,
    ui: { component: "list", field: { component: "textarea" } },
  }) as TinaField;

const isUrl: Validate = (value) =>
  value && !/^https?:\/\/\S+\.\S+/.test(value) ? "Bitte eine vollständige Adresse mit https:// eingeben" : undefined;
const isEmail: Validate = (value) =>
  value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? "Bitte eine gültige E-Mail-Adresse eingeben" : undefined;

const focusOptions = [
  { value: "50% 15%", label: "Oben" },
  { value: "50% 30%", label: "Eher oben" },
  { value: "50% 40%", label: "Leicht oben" },
  { value: "50% 50%", label: "Mitte" },
  { value: "50% 60%", label: "Leicht unten" },
  { value: "50% 70%", label: "Eher unten" },
  { value: "50% 85%", label: "Unten" },
];

/** A photo with its description and which part stays visible when it is cropped. */
const photo = (name: string, label: string, description?: string): TinaField => ({
  type: "object",
  name,
  label,
  description,
  fields: [
    {
      type: "image",
      name: "src",
      label: "Foto",
      description: "Hochladen oder aus der Mediathek wählen. Ideal: JPG, ca. 2400 px breit. Wird schwarz-weiss angezeigt.",
    },
    {
      type: "string",
      name: "focus",
      label: "Bildausschnitt",
      description: "Welcher Teil sichtbar bleibt, wenn das Foto zugeschnitten wird (leer = Mitte)",
      options: focusOptions,
    },
    {
      type: "string",
      name: "alt",
      label: "Bildbeschreibung",
      description: "Für Google und Screenreader. Leer = Standardtext aus «Allgemein».",
    },
  ],
});

/** Labels list entries in the admin by their title, e.g. "Reformer Pilates". */
const labelBy = (key: string, fallback: string) => ({
  itemProps: (item: Record<string, string | undefined>) => ({ label: item?.[key] || fallback }),
});

const emptyPhoto = { src: "", focus: "", alt: "" };

/** One document per collection: no "new" or "delete" buttons. */
const page = (
  name: string,
  label: string,
  route: string,
  fields: TinaField[],
): Collection => ({
  name,
  label,
  path: "content/data",
  format: "json",
  match: { include: name },
  ui: {
    allowedActions: { create: false, delete: false },
    // Opens the live preview of this page next to the form.
    router: () => route,
  },
  fields,
});

/* ── Pages ─────────────────────────────────────────────────────────────── */

const homeFields: TinaField[] = [
  {
    type: "object",
    name: "hero",
    label: "1 · Startbild & Zitat",
    fields: [
      text("quote", "Zitat", {
        long: true,
        required: true,
        description: "Erscheint gross über dem Startbild. Anführungszeichen werden automatisch gesetzt.",
      }),
      photo("photo", "Startbild"),
    ],
  },
  {
    type: "object",
    name: "about",
    label: "2 · Über mich",
    fields: [
      text("title", "Titel", { required: true }),
      photo("photo", "Portrait", "Hochformat (4:5)"),
      text("greeting", "Begrüssung", { description: "z. B. «Hallo,»" }),
      textList(
        "paragraphs",
        "Absätze",
        "Der erste Absatz erscheint gross, alle weiteren kleiner in zwei Spalten.",
      ),
      text("goal", "Mein Ziel", { long: true, description: "Grosser Text mit Linie darüber" }),
      text("closing", "Schlusssatz", { long: true }),
    ],
  },
  {
    type: "object",
    name: "events",
    label: "3 · Events & Teams",
    fields: [
      {
        type: "object",
        name: "partners",
        label: "Team-Logos",
        description: "Runde Logos über dem Text. Ohne Logo wird der Name angezeigt.",
        list: true,
        ui: { ...labelBy("name", "Neues Team"), defaultItem: { name: "Neues Team", logo: "" } },
        fields: [
          text("name", "Name", { required: true }),
          { type: "image", name: "logo", label: "Logo (optional)", description: "PNG oder SVG mit transparentem Hintergrund" },
        ],
      },
      text("text", "Text", { long: true }),
      text("references", "Referenzen", { long: true }),
      photo("photo", "Foto", "Hochformat (3:4)"),
    ],
  },
  {
    type: "object",
    name: "pilates",
    label: "4 · Was ist Pilates",
    fields: [
      text("title", "Titel", { required: true }),
      text("intro", "Einleitung", { long: true }),
      photo("smallPhoto", "Kleines Foto", "Neben der Einleitung, nur auf grossen Bildschirmen"),
      photo("widePhoto", "Breites Foto", "Über die ganze Breite"),
      text("featuresTitle", "Titel der Merkmale"),
      {
        type: "object",
        name: "features",
        label: "Merkmale",
        description: "Beim Darüberfahren mit der Maus erscheint das Foto. Reihenfolge per Ziehen ändern.",
        list: true,
        ui: {
          ...labelBy("title", "Neues Merkmal"),
          defaultItem: { title: "Neues Merkmal", text: "", photo: emptyPhoto },
        },
        fields: [text("title", "Titel", { required: true }), text("text", "Text", { long: true }), photo("photo", "Foto")],
      },
    ],
  },
  {
    type: "object",
    name: "principles",
    label: "5 · Prinzipien",
    fields: [
      text("intro", "Einleitung", { long: true }),
      {
        type: "object",
        name: "items",
        label: "Prinzipien",
        description: "Karten, die beim Scrollen seitwärts gleiten. Nummern werden automatisch gesetzt.",
        list: true,
        ui: {
          ...labelBy("title", "Neues Prinzip"),
          defaultItem: { title: "Neues Prinzip", text: "", photo: emptyPhoto },
        },
        fields: [text("title", "Titel", { required: true }), text("text", "Text", { long: true }), photo("photo", "Foto")],
      },
    ],
  },
  text("contactButton", "6 · Grosser Kontakt-Button", {
    required: true,
    description: "Führt zur Kontaktseite",
  }),
];

const coursesFields: TinaField[] = [
  {
    type: "object",
    name: "hero",
    label: "Startbild & Titel",
    fields: [text("title", "Titel", { long: true, required: true }), photo("photo", "Startbild")],
  },
  {
    type: "object",
    name: "courses",
    label: "Kurse",
    description: "Kurse hinzufügen, löschen oder per Ziehen neu ordnen.",
    list: true,
    ui: {
      ...labelBy("title", "Neuer Kurs"),
      defaultItem: {
        title: "Neuer Kurs",
        schedule: "Jeden … von … bis … Uhr",
        venue: "",
        address: "",
        note: "",
        partnerName: "",
        partnerLogo: "",
        partnerUrl: "",
        photo: emptyPhoto,
      },
    },
    fields: [
      text("title", "Kursname", { required: true }),
      text("schedule", "Wann & wo", { long: true, required: true }),
      text("venue", "Ort (fett)", { description: "Optional, z. B. «Health Art»" }),
      text("address", "Adresse", { description: "Optional, z. B. «Fällmissstrasse 12 | 8832 Wilen»" }),
      text("note", "Hinweis", { long: true, description: "Optional, kleiner Text darunter" }),
      text("partnerName", "Partner – Name", { description: "Steht im weissen Feld, solange kein Logo hochgeladen ist" }),
      { type: "image", name: "partnerLogo", label: "Partner – Logo (optional)" },
      text("partnerUrl", "Partner – Website", { validate: isUrl, description: "z. B. https://www.healthart.ch" }),
      photo("photo", "Foto", "Erscheint beim Darüberfahren mit der Maus"),
    ],
  },
  text("buttonText", "Button-Text bei jedem Kurs", { required: true }),
  text("buttonLink", "Button-Link", {
    description: "Leer = E-Mail an die Adresse aus «Allgemein». Sonst z. B. https://… oder mailto:…",
  }),
];

const contactFields: TinaField[] = [
  photo("photo", "Foto"),
  textList("titleLines", "Titel", "Eine Zeile pro Eintrag; jede zweite Zeile ist kursiv."),
  text("lead", "Untertitel"),
  {
    type: "object",
    name: "fields",
    label: "Formular – Feldnamen",
    fields: [text("name", "Name"), text("email", "E-Mail"), text("subject", "Betreff"), text("message", "Nachricht")],
  },
  text("submit", "Formular – Senden-Button", { required: true }),
  {
    type: "object",
    name: "messages",
    label: "Formular – Meldungen",
    fields: [
      text("nameMissing", "Name fehlt"),
      text("emailInvalid", "E-Mail ungültig"),
      text("mailAppOpened", "E-Mail-Programm geöffnet"),
      text("sent", "Nachricht gesendet"),
      text("failed", "Fehler", { description: "Die E-Mail-Adresse wird automatisch angehängt" }),
    ],
  },
];

const siteFields: TinaField[] = [
  {
    type: "boolean",
    name: "maintenance",
    label: "🚧 Wartungsseite anzeigen",
    description: "Ein = Besucher sehen nur die Wartungsseite statt der Website.",
  },
  {
    type: "object",
    name: "maintenancePage",
    label: "Wartungsseite – Texte",
    fields: [text("title", "Titel", { long: true }), text("text", "Text", { long: true })],
  },
  { type: "image", name: "logo", label: "Logo", description: "Rund dargestellt – quadratisches PNG" },
  {
    type: "object",
    name: "menu",
    label: "Menü",
    fields: [text("home", "Home", { required: true }), text("courses", "Kurse", { required: true }), text("contact", "Kontakt", { required: true })],
  },
  text("phone", "Telefon", { required: true, description: "z. B. +41 79 255 58 65" }),
  text("email", "E-Mail", { required: true, validate: isEmail }),
  text("instagram", "Instagram-Link", { validate: isUrl }),
  {
    type: "object",
    name: "footer",
    label: "Footer",
    fields: [
      text("tagline", "Slogan", { long: true }),
      text("copyright", "Copyright"),
      text("creditPrefix", "Credit – Text"),
      text("creditName", "Credit – Name"),
      text("creditUrl", "Credit – Link", { validate: isUrl }),
    ],
  },
  {
    type: "object",
    name: "seo",
    label: "Google & Browser-Tab",
    fields: [
      text("homeTitle", "Titel Home"),
      text("coursesTitle", "Titel Kurse"),
      text("contactTitle", "Titel Kontakt"),
      text("description", "Beschreibung für Google", { long: true }),
    ],
  },
  text("photoAlt", "Standard-Bildbeschreibung", {
    description: "Für alle Fotos ohne eigene Beschreibung",
  }),
];

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,

  build: { outputFolder: "admin", publicFolder: "public" },
  // Photos live in public/images – the existing ones show up in the media library.
  media: { tina: { mediaRoot: "images", publicFolder: "public" } },

  schema: {
    collections: [
      page("home", "Home", "/", homeFields),
      page("courses", "Kurse", "/kurse/", coursesFields),
      page("contact", "Kontakt", "/kontakt/", contactFields),
      page("site", "Allgemein (Logo, Menü, Footer, Kontaktdaten)", "/", siteFields),
    ],
  },
});
