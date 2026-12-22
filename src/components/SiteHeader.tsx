import Link from "next/link";
import { FiAnchor, FiArrowUpRight } from "react-icons/fi";
import { COMPANY } from "@/data/company";
import { COPY, LOCALE_PATHS, type LocaleProps } from "@/data/content";

export function Brand({ locale }: LocaleProps) {
  const copy = COPY[locale].navigation;

  return (
    <a href="#inicio" className="brand" aria-label={copy.homeLabel}>
      <span className="brand-icon"><FiAnchor aria-hidden="true" /></span>
      <span className="brand-text">
        <strong>Canal y Canal</strong>
        <small>{copy.brandSubtitle}</small>
      </span>
    </a>
  );
}

export default function SiteHeader({ locale }: LocaleProps) {
  const copy = COPY[locale].navigation;

  return (
    <header className="site-header">
      <div className="container header-layout">
        <Brand locale={locale} />
        <nav aria-label={copy.mainLabel}>
          {copy.items.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switch" role="group" aria-label={copy.languageLabel}>
            <Link href={LOCALE_PATHS.es} hrefLang="es" lang="es" aria-label="Español" aria-current={locale === "es" ? "page" : undefined}>ES</Link>
            <Link href={LOCALE_PATHS.en} hrefLang="en" lang="en" aria-label="English" aria-current={locale === "en" ? "page" : undefined}>EN</Link>
          </div>
          <a className="button header-contact" href={COMPANY.whatsapp} target="_blank" rel="noreferrer">
            {copy.contact} <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
