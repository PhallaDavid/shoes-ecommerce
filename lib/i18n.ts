import "server-only";

import type EnMessages from "@/messages/en.json";

export const locales = ["en", "kh"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export type Messages = typeof EnMessages;

const messageLoaders = {
  en: () => import("@/messages/en.json").then((m) => m.default),
  kh: () => import("@/messages/kh.json").then((m) => m.default),
} satisfies Record<Locale, () => Promise<Messages>>;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export async function getMessages(locale: Locale) {
  return messageLoaders[locale]();
}

export function withLocale(locale: Locale, href: string) {
  if (!href.startsWith("/")) return href;
  if (href === "/") return `/${locale}`;
  return `/${locale}${href}`;
}
