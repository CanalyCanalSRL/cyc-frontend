import Image from "next/image";
import { FiArrowDownRight, FiArrowRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "@/data/company";

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-ocean" aria-hidden="true">
          <Image src="/images/background/ocean.webp" alt="" fill sizes="100vw" preload className="hero-image" />
        </div>
        <div className="container hero-layout">
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span /> Salvamento y buceo profesional</p>
            <h1 id="hero-title">
              <span className="hero-title-line"><span>Experiencia</span></span>{" "}
              <span className="hero-title-line"><span>bajo el agua<span className="accent">.</span></span></span>
            </h1>
            <p className="hero-description">Especialistas en operaciones subacuáticas, salvamento y mantenimiento portuario. Desde Mar del Plata, al servicio de la actividad marítima.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={COMPANY.whatsapp} target="_blank" rel="noreferrer">
                <FaWhatsapp aria-hidden="true" /> Solicitar asistencia <FiArrowRight aria-hidden="true" />
              </a>
              <a className="hero-secondary" href="#services-and-jobs">Explorar servicios <FiArrowDownRight aria-hidden="true" /></a>
            </div>
            <a className="hero-location" href={COMPANY.map} target="_blank" rel="noreferrer">
              <FiMapPin aria-hidden="true" /> <span>{COMPANY.address}</span><FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="hero-facts">
        <div className="container facts-layout">
          <div><strong>Desde 2003</strong><span>Trayectoria empresarial</span></div>
          <div><strong>Personal propio</strong><span>Operaciones especializadas</span></div>
          <div><strong>Equipo especializado</strong><span>Asistencia en agua y puerto</span></div>
        </div>
      </div>
    </section>
  );
}
