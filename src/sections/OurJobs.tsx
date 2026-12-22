"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { FiArrowDown, FiArrowUpRight, FiMapPin, FiX } from "react-icons/fi";
import type { Job } from "@/data/jobs";
import type { COPY } from "@/data/content";

const LOCATIONS = ["all", "Buenos Aires", "Tierra del Fuego", "Mendoza"];
const INITIAL_COUNT = 6;

export default function OurJobs({ copy, allJobs }: { copy: typeof COPY.es.work; allJobs: Job[] }) {
  const [location, setLocation] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<Job | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const jobs = allJobs.filter((job) => location === "all" || job.location.endsWith(location));
  const visibleJobs = jobs.slice(0, expanded ? jobs.length : INITIAL_COUNT);
  const visibleCount = visibleJobs.length;

  function openPhoto(job: Job) {
    setSelected(job);
    dialogRef.current?.showModal();
  }

  return (
    <section id="our-jobs" className="section work-section">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2>{copy.heading[0]}<br className="desktop-break" />{" "}{copy.heading[1]}</h2>
          </div>
          <p>{copy.description}</p>
        </div>
        <div className="gallery-toolbar" data-reveal="fade">
          <div className="gallery-filters" role="group" aria-label={copy.filterLabel}>
            {LOCATIONS.map((item) => (
              <button type="button" key={item} aria-pressed={location === item} onClick={() => { setLocation(item); setExpanded(false); }}>
                {item === "all" ? copy.all : item}
              </button>
            ))}
          </div>
          <p aria-live="polite">{copy.showing} {visibleCount} {copy.of} {jobs.length} {copy.projects}</p>
        </div>
        <div className="jobs-grid">
          {allJobs.map((job) => (
            <article className="job-card" key={job.src} hidden={!visibleJobs.includes(job)} data-reveal>
              <button type="button" className="job-photo" onClick={() => openPhoto(job)} aria-label={`${copy.expand}: ${job.title}`}>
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
              {expanded ? copy.showLess : `${copy.showAll} ${jobs.length} ${copy.projects}`} <FiArrowDown className={expanded ? "rotate-icon" : undefined} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <dialog ref={dialogRef} className="photo-dialog" aria-label={selected?.title ?? copy.photoLabel} onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <div className="dialog-content">
          <button className="dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label={copy.closePhoto}><FiX aria-hidden="true" /></button>
          {selected && <>
            <div className="dialog-image"><Image src={selected.src} alt={selected.title} fill sizes="90vw" /></div>
            <div className="dialog-caption"><h3>{selected.title}</h3><p>{selected.location}</p></div>
          </>}
        </div>
      </dialog>
    </section>
  );
}
