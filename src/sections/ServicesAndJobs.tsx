import { FiAnchor, FiShield, FiTool, FiArrowRight } from "react-icons/fi";
import { COPY, type LocaleProps } from "@/data/content";
import { SERVICES } from "@/data/services";

const ICONS = {
  operations: FiAnchor,
  inspections: FiShield,
  maintenance: FiTool,
};

export default function ServicesAndJobs({ locale }: LocaleProps) {
  const copy = COPY[locale].services;

  return (
    <section id="services-and-jobs" className="section services-section">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2>{copy.heading[0]}<br className="desktop-break" />{" "}{copy.heading[1]}</h2>
          </div>
          <p>{copy.description}</p>
        </div>
        <div className="services-grid">
          {SERVICES.map((group) => {
            const service = group[locale];
            const Icon = ICONS[group.id];
            return (
              <article className="service-card" data-reveal key={group.id}>
                <div className="service-icon" aria-hidden="true"><Icon /></div>
                <h3>{service.label}</h3>
                <ul>
                  {service.items.map((item) => (
                    <li key={item.title}>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <a className="text-link" href="#contact">{copy.contact} <FiArrowRight aria-hidden="true" /></a>
      </div>
    </section>
  );
}
