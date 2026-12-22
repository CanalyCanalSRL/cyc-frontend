import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { COPY, type LocaleProps } from "@/data/content";

export default function AboutUs({ locale }: LocaleProps) {
  const copy = COPY[locale].about;

  return (
    <section id="us" className="section about-section">
      <div className="container about-layout">
        <div className="about-media" data-reveal="left">
          <figure className="portrait">
            <Image src="/images/us/george.webp" alt={copy.portraitAlt} fill sizes="(max-width: 850px) 100vw, 40vw" />
            <figcaption>{copy.portraitCaption}</figcaption>
          </figure>
          <figure className="history-photo">
            <Image src="/images/us/COMIENZOS-DE-JORGE-.webp" alt={copy.historyAlt} fill sizes="180px" />
          </figure>
        </div>
        <div className="about-copy" data-reveal="right">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2>{copy.heading[0]}<br className="desktop-break" />{" "}{copy.heading[1]}</h2>
          <p>{copy.introduction}</p>
          <p>{copy.history}</p>
          <div className="history-dates">
            <div><strong>1978</strong><span>{copy.year1978}</span></div>
            <div><strong>2003</strong><span>{copy.year2003}</span></div>
          </div>
          <a className="text-link" href="#contact">{copy.contact} <FiArrowRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
