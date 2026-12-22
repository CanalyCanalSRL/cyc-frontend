import { FiAnchor, FiArrowUpRight } from "react-icons/fi";
import { COMPANY, NAV_ITEMS } from "@/data/company";

export function Brand() {
  return (
    <a href="#inicio" className="brand" aria-label="Canal y Canal SRL, inicio">
      <span className="brand-icon"><FiAnchor aria-hidden="true" /></span>
      <span className="brand-text">
        <strong>Canal y Canal</strong>
        <small>Salvamento y buceo SRL</small>
      </span>
    </a>
  );
}

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-layout">
        <Brand />
        <nav aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="button header-contact" href={COMPANY.whatsapp} target="_blank" rel="noreferrer">
          Hablemos <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
