import Image from "next/image";
import { FiArrowDownRight, FiArrowRight, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "@/data/company";

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span /> Salvamento y buceo profesional</p>
          <h1 id="hero-title">Experiencia <br className="desktop-break" />bajo el agua<span className="accent">.</span></h1>
          <p className="hero-description">Especialistas en operaciones subacuáticas, salvamento y mantenimiento portuario. Desde Mar del Plata, al servicio de la actividad marítima.</p>
          <div className="hero-actions">
            <a className="button button-primary" href={COMPANY.whatsapp} target="_blank" rel="noreferrer">
              <FaWhatsapp aria-hidden="true" /> Solicitar asistencia <FiArrowRight aria-hidden="true" />
            </a>
            <a className="hero-secondary" href="#services-and-jobs">Explorar servicios <FiArrowDownRight aria-hidden="true" /></a>
          </div>
          <div className="hero-location"><FiMapPin aria-hidden="true" /> Puerto de Mar del Plata, Argentina</div>
        </div>
        <figure className="hero-media">
          <Image src="/images/works/mantenimiento-ypf-ushuaia.webp" alt="Equipo de Canal y Canal preparando una operación de buceo en Ushuaia" fill sizes="(max-width: 850px) 100vw, 52vw" preload className="hero-image" />
          <figcaption><span>Operación de mantenimiento para YPF</span><small>Ushuaia, Tierra del Fuego</small></figcaption>
        </figure>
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
