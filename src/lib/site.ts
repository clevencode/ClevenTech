import { site, ui, type Locale } from "../config";

export function otherLocale(lang: Locale): Locale {
  return lang === "ht" ? "fr" : "ht";
}

export function homePath(lang: Locale): string {
  return `/${lang}/`;
}

export function postPath(lang: Locale, slug: string): string {
  return `/${lang}/blog/${slug}/`;
}

export function aboutPath(lang: Locale): string {
  return `/${lang}/sou-nou/`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).href;
}

export function formatDate(date: Date, lang: Locale): string {
  if (lang === "fr") {
    return date.toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  return `${date.getDate()} ${ui.ht.months[date.getMonth()]} ${date.getFullYear()}`;
}

export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
