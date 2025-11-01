// src/sections/OurJobsSection.tsx
"use client";

import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Card from "@/components/Card";

const JOBS = [
  {
    src: "/images/puerto.webp",
    title: "Puerto",
    location: "Necochea, Buenos Aires",
  },
  {
    src: "/images/planta-orion.webp",
    title:
      "Relevamiento subacuático y medición de espesores en muelle de la Planta Orión",
    location: "Ushuaia, Tierra del Fuego",
  },
  {
    src: "/images/central-nihuil.webp",
    title:
      "Buceo en las instalaciones de la Central Hidroeléctrica Nihuil 1 ubicada sobre el cañón del Atuel",
    location: "San Rafael, Mendoza",
  },
  {
    src: "/images/muelle-servicio.webp",
    title: "Asistencia en muelles y embarcaciones",
    location: "Mar del Plata, Buenos Aires",
  },
  {
    src: "/images/embarcacion.webp",
    title: "Operaciones subacuáticas de mantenimiento",
    location: "Bahía Blanca, Buenos Aires",
  },
  {
    src: "/images/servicio-puerto.webp",
    title: "Operaciones en puerto y fondeo",
    location: "Patagonia Argentina",
  },
];

export default function OurJobs() {
  const [current, setCurrent] = useState(0);
  const total = JOBS.length;

  const goPrev = () => setCurrent((p) => (p === 0 ? total - 1 : p - 1));
  const goNext = () => setCurrent((p) => (p === total - 1 ? 0 : p + 1));

  return (
    <section
      id="trabajos"
      className="bg-[var(--color-bg)] py-16 scroll-mt-[80px] overflow-x-hidden overflow-y-visible"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-0">
        {/* HEADER */}
        <header className="text-center mb-10 flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand)]">
            Nuestros trabajos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">Tareas realizadas</h2>
          <p className="text-white/70 max-w-3xl mx-auto text-sm md:text-base">
            Algunos de los servicios y operaciones que realizamos en muelles,
            puertos y embarcaciones.
          </p>
        </header>

        {/* ========== MOBILE: carrusel 1x1, full width, sin altura fija ========== */}
        <div className="md:hidden w-full overflow-x-hidden">
          <div
            className="grid transition-transform duration-500 ease-out"
            style={{
              gridTemplateColumns: `repeat(${total}, 100%)`,
              transform: `translateX(-${current * 100}%)`,
            }}
          >
            {JOBS.map((job, index) => (
              <div key={job.title + index} className="w-full min-w-0 py-1">
                {/* card mobile, 100% ancho */}
                <div className="relative w-full rounded-2xl overflow-hidden">
                  <div className="bg-[var(--color-bg-soft)]/85 border border-white/5 rounded-2xl flex flex-col overflow-hidden">
                    {/* imagen */}
                    <div className="relative w-full aspect-[16/9]">
                      <img
                        src={job.src}
                        alt={job.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {/* contenido */}
                    <div className="px-4 pt-3 pb-4 flex flex-col gap-2">
                      <h3 className="text-base font-semibold leading-tight">
                        {job.title}
                      </h3>
                      <p className="text-sm text-white/75 leading-relaxed">
                        {job.location}
                      </p>
                    </div>
                  </div>

                  {/* flechas dentro */}
                  {total > 1 && (
                    <>
                      <button
                        onClick={goPrev}
                        aria-label="Anterior"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--color-bg)]/75 border border-white/20 flex items-center justify-center text-white backdrop-blur-sm"
                      >
                        <FiChevronLeft />
                      </button>
                      <button
                        onClick={goNext}
                        aria-label="Siguiente"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--color-bg)]/75 border border-white/20 flex items-center justify-center text-white backdrop-blur-sm"
                      >
                        <FiChevronRight />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* dots */}
          {total > 1 && (
            <div className="flex items-center justify-center gap-2 mt-4">
              {JOBS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 rounded-full transition-all ${
                    current === idx
                      ? "w-5 bg-[var(--color-brand)]"
                      : "w-2 bg-white/30"
                  }`}
                  aria-label={`Ir al trabajo ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* ========== DESKTOP: grilla fija ========== */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-6">
          {JOBS.map((job) => (
            <Card
              key={job.title}
              variant="compactImage"
              src={job.src}
              title={job.title}
              description={job.location}
              showLocationIcon
            />
          ))}
        </div>
      </div>
    </section>
  );
}
