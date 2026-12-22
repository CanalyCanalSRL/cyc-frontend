import { Brand } from "./SiteHeader";
import { COMPANY } from "@/data/company";
import { COPY, type LocaleProps } from "@/data/content";

export default function SiteFooter({ locale }: LocaleProps) {
  const copy = COPY[locale].navigation;

  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <Brand locale={locale} />
        <nav aria-label={copy.footerLabel}>
          {copy.items.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <p>© {new Date().getFullYear()} {COMPANY.name}</p>
      </div>
    </footer>
  );
}
