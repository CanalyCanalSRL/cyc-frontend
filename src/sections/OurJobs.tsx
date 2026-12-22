"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { FiArrowDown, FiArrowUpRight, FiMapPin, FiX } from "react-icons/fi";
import { JOBS } from "@/data/jobs";

const LOCATIONS = ["Todos", "Buenos Aires", "Tierra del Fuego", "Mendoza"];
const INITIAL_COUNT = 6;

export default function OurJobs() {
  const [location, setLocation] = useState("Todos");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<(typeof JOBS)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const jobs = JOBS.filter((job) => location === "Todos" || job.location.endsWith(location));
  const visibleJobs = jobs.slice(0, expanded ? jobs.length : INITIAL_COUNT);
  const visibleCount = visibleJobs.length;

  function openPhoto(job: (typeof JOBS)[number]) {
    setSelected(job);
    dialogRef.current?.showModal();
  }

  return (
    <section id="our-jobs" className="section work-section">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">Nuestros trabajos</p>
            <h2>Trabajo real.<br className="desktop-break" /> Experiencia en el agua.</h2>
          </div>
          <p>Operaciones realizadas en puertos, embarcaciones, obras marítimas y centrales hidroeléctricas de Argentina.</p>
        </div>
        <div className="gallery-toolbar" data-reveal="fade">
          <div className="gallery-filters" role="group" aria-label="Filtrar trabajos por provincia">
            {LOCATIONS.map((item) => (
              <button type="button" key={item} aria-pressed={location === item} onClick={() => { setLocation(item); setExpanded(false); }}>
                {item}
              </button>
            ))}
          </div>
          <p aria-live="polite">Mostrando {visibleCount} de {jobs.length} trabajos</p>
        </div>
        <div className="jobs-grid">
          {JOBS.map((job) => (
            <article className="job-card" key={job.src} hidden={!visibleJobs.includes(job)} data-reveal>
              <button type="button" className="job-photo" onClick={() => openPhoto(job)} aria-label={`Ampliar foto: ${job.title}`}>
                <Image src={job.src} alt={job.title} fill sizes="(max-width: 600px) 92vw, (max-width: 950px) 45vw, 33vw" />
                <span className="photo-expand"><FiArrowUpRight aria-hidden="true" /></span>
              </button>
              <div className="job-info">
                <p><FiMapPin aria-hidden="true" /> {job.location}</p>
                <h3>{job.title}</h3>
              </div>
            </article>
          ))}
        </div>
        {jobs.length > INITIAL_COUNT && (
          <div className="gallery-more">
            <button type="button" className="button button-outline" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>
              {expanded ? "Ver menos trabajos" : `Ver los ${jobs.length} trabajos`} <FiArrowDown className={expanded ? "rotate-icon" : undefined} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <dialog ref={dialogRef} className="photo-dialog" aria-label={selected?.title ?? "Fotografía del trabajo"} onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <div className="dialog-content">
          <button className="dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Cerrar fotografía"><FiX aria-hidden="true" /></button>
          {selected && <>
            <div className="dialog-image"><Image src={selected.src} alt={selected.title} fill sizes="90vw" /></div>
            <div className="dialog-caption"><h3>{selected.title}</h3><p>{selected.location}</p></div>
          </>}
        </div>
      </dialog>
    </section>
  );
}
