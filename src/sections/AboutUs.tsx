import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";

export default function AboutUs() {
  return (
    <section id="us" className="section about-section">
      <div className="container about-layout">
        <div className="about-media" data-reveal="left">
          <figure className="portrait">
            <Image src="/images/us/george.webp" alt="Héctor Jorge Canal con su equipo de buceo" fill sizes="(max-width: 850px) 100vw, 40vw" />
            <figcaption>Héctor Jorge Canal · Perito Naval 45-B</figcaption>
          </figure>
          <figure className="history-photo">
            <Image src="/images/us/COMIENZOS-DE-JORGE-.webp" alt="Fotografía histórica de los comienzos de Jorge Canal" fill sizes="180px" />
          </figure>
        </div>
        <div className="about-copy" data-reveal="right">
          <p className="eyebrow">Nuestra historia</p>
          <h2>Una vida dedicada<br className="desktop-break" /> al mar.</h2>
          <p>Salvamento y Buceo Canal y Canal SRL inició sus actividades el 2 de mayo de 2003, con una larga trayectoria en el puerto de Mar del Plata.</p>
          <p>Su socio gerente, Héctor Jorge Canal, es perito naval 45-B y cuenta con una historia en la actividad que se remonta a 1978, cuando fundó Toledo y Canal SRL.</p>
          <div className="history-dates">
            <div><strong>1978</strong><span>Fundación de Toledo y Canal SRL</span></div>
            <div><strong>2003</strong><span>Inicio de Canal y Canal SRL</span></div>
          </div>
          <a className="text-link" href="#contact">Contactá a nuestro equipo <FiArrowRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
