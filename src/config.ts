export const locales = ["ht", "fr"] as const;
export type Locale = (typeof locales)[number];

export const site = {
  name: "ClevenTech",
  url: "https://cleventech.pages.dev",
};

export const ui = {
  ht: {
    lang: "ht",
    ogLocale: "ht_HT",
    tagline: "Teknoloji, nan kreyòl, pou tout moun.",
    latest: "Dènye atik",
    read: "Li atik la",
    home: "Akèy",
    switchLabel: "Lang",
    themeLabel: "Koulè",
    themeLight: "Jou",
    themeDark: "Nwit",
    skip: "Ale nan kontni an",
    shareLabel: "Pataje",
    minutes: "min lekti",
    footer: "Ekri pou Ayisyen nan peyi a ak nan dyaspora. Pa gen reklam lou.",
    about: "Sou nou",
    aboutTitle: "Sou ClevenTech",
    aboutBody:
      "ClevenTech eksplike teknoloji an kreyòl — pou moun sou telefòn, ak done ki chè. Nou pataje sou WhatsApp ak Facebook. Pa gen reklam lou, ni kont pou kreye.",
    shareWhatsapp: "Pataje sou WhatsApp",
    shareFacebook: "Pataje sou Facebook",
    otherLang: "Li an franse",
    related: "Li tou",
    tagsLabel: "Sijè",
    notFoundTitle: "Paj sa a pa egziste",
    notFoundBody: "Atik la deplase, oswa lyen an pa bon.",
    months: [
      "janvye",
      "fevriye",
      "mas",
      "avril",
      "me",
      "jen",
      "jiyè",
      "out",
      "septanm",
      "oktòb",
      "novanm",
      "desanm",
    ],
  },
  fr: {
    lang: "fr",
    ogLocale: "fr_FR",
    tagline: "La tech expliquée, en créole et en français.",
    latest: "Derniers articles",
    read: "Lire l’article",
    home: "Accueil",
    switchLabel: "Langue",
    themeLabel: "Thème",
    themeLight: "Jour",
    themeDark: "Nuit",
    skip: "Aller au contenu",
    shareLabel: "Partager",
    minutes: "min de lecture",
    footer: "Écrit pour les Haïtiens en Haïti et dans la diaspora. Pas de pubs lourdes.",
    about: "À propos",
    aboutTitle: "À propos de ClevenTech",
    aboutBody:
      "ClevenTech explique la tech en créole — pour lire sur téléphone, avec un forfait cher. On partage sur WhatsApp et Facebook. Pas de pubs lourdes, pas de compte à créer.",
    shareWhatsapp: "Partager sur WhatsApp",
    shareFacebook: "Partager sur Facebook",
    otherLang: "Li nan kreyòl",
    related: "À lire aussi",
    tagsLabel: "Sujets",
    notFoundTitle: "Cette page n’existe pas",
    notFoundBody: "L’article a été déplacé, ou le lien est incorrect.",
    months: [],
  },
} as const;

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
