import type { Metadata } from "next";
import { COMPANY } from "./company";
import { COPY, LOCALE_PATHS, type Locale } from "./content";

export function getPageMetadata(locale: Locale): Metadata {
  const copy = COPY[locale].meta;
  const path = LOCALE_PATHS[locale];

  return {
    metadataBase: new URL(COMPANY.url),
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: path,
      languages: { es: "/", en: "/en", "x-default": "/" },
    },
    icons: { icon: "/ancla.ico" },
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_AR" : "en_GB",
      alternateLocale: locale === "es" ? "en_GB" : "es_AR",
      url: path,
      siteName: COMPANY.name,
      title: copy.title,
      description: copy.description,
      images: [{ url: "/images/background/ocean.webp", width: 2560, height: 1600, alt: copy.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [{ url: "/images/background/ocean.webp", alt: copy.imageAlt }],
    },
  };
}
