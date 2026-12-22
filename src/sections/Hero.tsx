import Image from "next/image";
import { FiArrowDownRight, FiArrowRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "@/data/company";
import { COPY, type LocaleProps } from "@/data/content";

export default function Hero({ locale }: LocaleProps) {
  const copy = COPY[locale].hero;

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-ocean" aria-hidden="true">
          <Image src="/images/background/ocean.webp" alt="" fill sizes="100vw" preload className="hero-image" />
        </div>
        <div className="container hero-layout">
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span /> {copy.eyebrow}</p>
            <h1 id="hero-title">
              <span className="hero-title-line"><span>{copy.title[0]}</span></span>{" "}
              <span className="hero-title-line"><span>{copy.title[1]}<span className="accent">.</span></span></span>
            </h1>
            <p className="hero-description">{copy.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={COMPANY.whatsapp} target="_blank" rel="noreferrer">
                <FaWhatsapp aria-hidden="true" /> {copy.assistance} <FiArrowRight aria-hidden="true" />
              </a>
              <a className="hero-secondary" href="#services-and-jobs">{copy.explore} <FiArrowDownRight aria-hidden="true" /></a>
            </div>
            <a className="hero-location" href={COMPANY.map} target="_blank" rel="noreferrer">
              <FiMapPin aria-hidden="true" /> <span>{COMPANY.address}</span><FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="hero-facts">
        <div className="container facts-layout">
          {copy.facts.map((fact) => (
            <div key={fact.title}><strong>{fact.title}</strong><span>{fact.description}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
