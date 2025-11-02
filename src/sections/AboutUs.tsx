// src/sections/AboutUsSection.tsx
"use client";

import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Card from "@/components/Card";

const ABOUT_CARDS = [
  {
    src: "/images/us/COMIENZOS-DE-JORGE-.webp",
    title:
      "La empresa Salvamento y Buceo Canal y Canal SRL inició sus actividades el día 02 de mayo de 2003.",
  },
  {
    src: "/images/us/george.webp",
    title:
      "Hector Jorge Canal, socio gerente de la empresa mencionada. Perito Naval 45-B",
  },
  {
    src: "/images/us/camioneta.jpeg",
    title: "Larga trayectoria en el puerto de Mar del Plata.",
  },
  {
    src: "/images/us/george-sea.jpeg",
    title: "En 1978 fundó la empresa Toledo y Canal SRL",
  },
];

export default function AboutUs() {
  const [current, setCurrent] = useState(0);
  const total = ABOUT_CARDS.length;

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1));
  };
  return (
    <section
      id="nosotros"
      className="relative bg-[var(--color-bg)] pt-10 pb-14 md:pt-16 md:pb-20"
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
            embarcaciones y mantenimiento portuario.
          </p>
        </header>

        <div className="md:hidden mt-8">
          <div className="relative max-w-sm mx-auto">
            <Card
              key={ABOUT_CARDS[current].title}
              src={ABOUT_CARDS[current].src}
              title={ABOUT_CARDS[current].title}
              variant="showcase"
              compactMobile
            />

            <button
              onClick={handlePrev}
              className="absolute top-1/2 -left-4 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white"
              aria-label="Anterior"
            >
              <FiChevronLeft />
            </button>
            <button
              onClick={handleNext}
              className="absolute top-1/2 -right-4 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white"
              aria-label="Siguiente"
            >
              <FiChevronRight />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-5">
            {ABOUT_CARDS.map((card, idx) => (
              <button
                key={card.title}
                onClick={() => setCurrent(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === current ? "w-7 bg-white" : "w-2 bg-white/30"
                }`}
                aria-label={`Ir a la tarjeta ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-4 md:gap-6 mt-10">
          {ABOUT_CARDS.map((card) => (
            <Card
              key={card.title}
              variant="showcase"
              src={card.src}
              title={card.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
