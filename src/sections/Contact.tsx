import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiClock, FiInstagram, FiMail, FiPhone } from "react-icons/fi";
import { COMPANY } from "@/data/company";
import { COPY, type LocaleProps } from "@/data/content";
import LocationMap from "@/components/LocationMap";

export default function Contact({ locale }: LocaleProps) {
  const copy = COPY[locale].contact;

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-heading contact-heading" data-reveal>
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2>{copy.heading[0]}<br className="desktop-break" />{" "}{copy.heading[1]}</h2>
          </div>
          <p>{copy.description}</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info" data-reveal="left">
            <a className="button button-primary contact-whatsapp" href={COMPANY.whatsapp} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> {copy.whatsapp} <FiArrowUpRight aria-hidden="true" /></a>
            <a className="contact-row" href={COMPANY.phoneHref}>
              <FiPhone aria-hidden="true" /><div><span>Jorge Canal</span><strong>{COMPANY.phone}</strong></div><FiArrowUpRight className="row-arrow" aria-hidden="true" />
            </a>
            <a className="contact-row" href={`mailto:${COMPANY.email}`}>
              <FiMail aria-hidden="true" /><div><span>{copy.email}</span><strong>{COMPANY.email}</strong></div><FiArrowUpRight className="row-arrow" aria-hidden="true" />
            </a>
            <a className="contact-row" href={COMPANY.instagram} target="_blank" rel="noreferrer">
              <FiInstagram aria-hidden="true" /><div><span>Instagram</span><strong>{COMPANY.instagramHandle}</strong></div><FiArrowUpRight className="row-arrow" aria-hidden="true" />
            </a>
            <div className="contact-row"><FiClock aria-hidden="true" /><div><span>{copy.hours}</span><strong>{COMPANY.hours}</strong></div></div>
          </div>
          <LocationMap locale={locale} copy={copy.map} />
        </div>
      </div>
    </section>
  );
}
