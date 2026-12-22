import { Brand } from "./SiteHeader";
import { COMPANY, NAV_ITEMS } from "@/data/company";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <Brand />
        <nav aria-label="Navegación del pie de página">
          {NAV_ITEMS.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <p>© {new Date().getFullYear()} {COMPANY.name}</p>
      </div>
    </footer>
  );
}
