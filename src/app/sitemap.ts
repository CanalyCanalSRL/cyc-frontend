import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";
import { LOCALE_PATHS } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    es: COMPANY.url + LOCALE_PATHS.es,
    en: COMPANY.url + LOCALE_PATHS.en,
    "x-default": COMPANY.url + LOCALE_PATHS.es,
  };

  return [languages.es, languages.en].map((url) => ({ url, alternates: { languages } }));
}
