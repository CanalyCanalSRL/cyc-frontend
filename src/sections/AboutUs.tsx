// src/sections/AboutUsSection.tsx
"use client";

import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Card from "@/components/Card";

const ABOUT_CARDS = [
  {
    src: "/images/COMIENZOS-DE-JORGE-.webp",
    title: "Fundación",
    description:
      "La empresa Salvamento y Buceo Canal y Canal SRL inició sus actividades el día 02 de mayo de 2003.",
  },
  {
    src: "/images/george.webp",
    title: "Hector Jorge Canal",
    description: "Socio gerente de la empresa mencionada. Perito Naval 45-B",
  },
  {
    src: "/images/camioneta.jpeg",
    title: "Larga trayectoria en el puerto de Mar del Plata.",
  },
  {
    src: "/images/george-sea.jpeg",
    title: "En 1978 fundó la empresa Toledo y Canal SRL",
  },
];

export default function AboutUs() {
  const [current, setCurrent] = useState(0);
  const total = ABOUT_CARDS.length;

  const goPrev = () => setCurrent((p) => (p === 0 ? total - 1 : p - 1));
  const goNext = () => setCurrent((p) => (p === total - 1 ? 0 : p + 1));

  return (
    <section
      id="nosotros"
      className="bg-[var(--color-bg)] py-16 scroll-mt-[80px] "
    >
      <div className="mx-auto max-w-6xl px-4 md:px-0">
        {/* header */}
        <header className="text-center mb-10 flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand)]">
            Nosotros
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">Quiénes somos</h2>
          <p className="text-white/70 max-w-3xl mx-auto text-sm md:text-base">
            Equipo especializado en trabajos subacuáticos, asistencia a
            embarcaciones y mantenimiento portuario en el sur.
          </p>
        </header>

        {/* ===== MOBILE ===== */}
        <div className="md:hidden w-full">
          <div
            className="grid transition-transform duration-500 ease-out"
            style={{
              gridTemplateColumns: `repeat(${total}, 100%)`,
              transform: `translateX(-${current * 100}%)`,
            }}
          >
            {ABOUT_CARDS.map((card, index) => (
              <div key={card.title + index} className="w-full min-w-0 py-1">
                <div className="relative w-full rounded-2xl overflow-visible">
                  <div className="bg-[var(--color-bg-soft)]/85 border border-white/5 rounded-2xl flex flex-col overflow-hidden">
                    <div className="relative w-full aspect-[16/9]">
                      <img
                        src={card.src}
                        alt={card.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {/* contenido */}
                    <div className="px-4 pt-3 pb-4 flex flex-col gap-2">
                      <h3 className="text-base font-semibold leading-tight">
                        {card.title}
                      </h3>
                      {card.description ? (
                        <p className="text-sm text-white/75 leading-relaxed">
                          {card.description}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* flechas dentro, no agrandan el contenedor */}
                  {total > 1 && (
                    <>
                      <button
                        onClick={goPrev}
                        aria-label="Anterior"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--color-bg)]/75 border border-white/20 flex items-center justify-center text-white"
                      >
                        <FiChevronLeft />
                      </button>
                      <button
                        onClick={goNext}
                        aria-label="Siguiente"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[var(--color-bg)]/75 border border-white/20 flex items-center justify-center text-white"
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
              {ABOUT_CARDS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 rounded-full transition-all ${
                    current === idx
                      ? "w-5 bg-[var(--color-brand)]"
                      : "w-2 bg-white/30"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* ===== DESKTOP ===== */}
        <div className="hidden md:grid md:grid-cols-4 md:gap-6">
          {ABOUT_CARDS.map((card) => (
            <Card
              key={card.title}
              variant="showcase"
              src={card.src}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
