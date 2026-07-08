import { pt } from "./pt";
import { en } from "./en";
import type { Dictionary } from "./types";

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return locale === "pt" ? pt : en;
}

export { profile } from "./profile";
export type { Dictionary } from "./types";
