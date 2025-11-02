import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Card from "@/components/Card";
import { FiMapPin } from "react-icons/fi";

const JOBS = [
  {
    src: "/images/works/mantenimiento-ypf-ushuaia.webp",
    title: "Mantenimiento para YPF",
    location: "Ushuaia, Tierra del Fuego",
  },
  {
    src: "/images/works/buceo-nihuiles.webp",
    title: "Trabajos de buceo en dique Los Nihuiles",
    location: "San Rafael, Mendoza",
  },
  {
    src: "/images/works/hundimiento-emisario-submarino.webp",
    title: "Buceo para hundimiento de cañerías en emisario submarino",
    location: "Mar del Plata, Buenos Aires",
  },
  {
    src: "/images/works/buceo-buque-spi.webp",
    title: "Buceo para recalce de buque en dique flotante SPI",
    location: "Mar del Plata, Buenos Aires",
  },
  {
    src: "/images/works/inspeccion-casco-pesquero.webp",
    title: "Inspección de casco en buque pesquero en muelle",
    location: "Ushuaia, Tierra del Fuego",
  },
  {
    src: "/images/works/inspeccion-casco-buque-ultrasonido.webp",
    title:
      "Inspección por ultrasonido del casco en buque explorador de petróleo",
    location: "Mar del Plata, Buenos Aires",
  },
  {
    src: "/images/works/Ushuaia-orion.webp",
    title:
      "Relevamiento subacuático y medición de espesores en muelle Planta Orión",
    location: "Ushuaia, Tierra del Fuego",
  },
  {
    src: "/images/works/nihuil-mendoza.webp",
    title: "Buceo en instalaciones de la Central Hidroeléctrica Nihuil I",
    location: "San Rafael, Mendoza",
  },
  {
    src: "/images/works/reflotamiento-nueva-virgen.webp",
    title: "Reflotamiento del buque Nueva Virgen de Luján",
    location: "Lavalle, Buenos Aires",
  },
  {
    src: "/images/works/emisario-mdp.webp",
    title: "Mantenimiento de emisario submarino en puerto",
    location: "Mar del Plata, Buenos Aires",
  },
  {
    src: "/images/works/ushuaia-bahia-golondrina.webp",
    title: "Instalación de emisario submarino",
    location: "Ushuaia, Tierra del Fuego",
  },
  {
    src: "/images/works/draga-idun-r.webp",
    title: "Operación de Draga Idun R",
    location: "Mar del Plata, Buenos Aires",
  },
];

export default function OurJobsSection() {
  // mobile
  const [current, setCurrent] = useState(0);
  const total = JOBS.length;

  const goPrev = () => setCurrent((p) => (p === 0 ? total - 1 : p - 1));
  const goNext = () => setCurrent((p) => (p === total - 1 ? 0 : p + 1));

  // desktop
  const itemsPerSlide = 3;
  const totalDesktopSlides = Math.ceil(total / itemsPerSlide);
  const [currentDesktop, setCurrentDesktop] = useState(0);

  const goPrevDesktop = () =>
    setCurrentDesktop((p) => (p === 0 ? totalDesktopSlides - 1 : p - 1));
  const goNextDesktop = () =>
    setCurrentDesktop((p) => (p === totalDesktopSlides - 1 ? 0 : p + 1));

  const desktopStart = currentDesktop * itemsPerSlide;
  const desktopVisible = JOBS.slice(desktopStart, desktopStart + itemsPerSlide);

  return (
    <section
      id="our-jobs"
      className="bg-bg mt-16 overflow-x-hidden overflow-y-visible"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <header className="text-center flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.25em] text-brand">
            Nuestros trabajos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">Tareas realizadas</h2>
          <p className="text-white/70 max-w-3xl mx-auto text-sm md:text-base">
            Algunos de los servicios y operaciones que realizamos en muelles,
            puertos y embarcaciones.
          </p>
        </header>

        {/* ========== MOBILE ========== */}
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
                <div className="relative w-full rounded-2xl overflow-hidden h-[360px]">
                  <div className="bg-bg-soft/80 border border-white/5 rounded-2xl flex flex-col h-full overflow-hidden">
                    <div className="relative w-full h-52 shrink-0">
                      <img
                        src={job.src}
                        alt={job.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="px-4 pt-3 pb-3 flex flex-col gap-1">
                      <h3 className="text-base font-semibold leading-snug">
                        {job.title}
                      </h3>
                      <p className="text-sm text-white/75 leading-relaxed line-clamp-1 items-center gap-2 inline-flex">
                        <FiMapPin className="shrink-0" />
                        {job.location}
                      </p>
                    </div>
                  </div>

                  {total > 1 && (
                    <>
                      <button
                        onClick={goPrev}
                        aria-label="Anterior"
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/30 border border-white/20 flex items-center justify-center text-white backdrop-blur-sm"
                      >
                        <FiChevronLeft />
                      </button>
                      <button
                        onClick={goNext}
                        aria-label="Siguiente"
                        className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/30 border border-white/20 flex items-center justify-center text-white backdrop-blur-sm"
                      >
                        <FiChevronRight />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {total > 1 && (
            <div className="flex justify-center gap-2 mt-4">
              {JOBS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 rounded-full transition-all ${
                    current === idx ? "w-5 bg-brand" : "w-2 bg-white/30"
                  }`}
                  aria-label={`Ir al trabajo ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* ========== DESKTOP ========== */}
        <div className="hidden md:block">
          <div className="flex items-center justify-between mb-6 gap-4">
            <p className="text-white/50 text-sm">
              Mostrando {desktopStart + 1}-
              {Math.min(desktopStart + itemsPerSlide, total)} de {total}
            </p>
            <div className="flex gap-3">
              <button
                onClick={goPrevDesktop}
                className="h-10 w-10 rounded-full bg-bg-soft/50 border border-white/10 flex items-center justify-center text-white hover:bg-bg-soft transition"
                aria-label="Trabajos anteriores"
              >
                <FiChevronLeft />
              </button>
              <button
                onClick={goNextDesktop}
                className="h-10 w-10 rounded-full bg-bg-soft/50 border border-white/10 flex items-center justify-center text-white hover:bg-bg-soft transition"
                aria-label="Trabajos siguientes"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {desktopVisible.map((job) => (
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

          {totalDesktopSlides > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: totalDesktopSlides }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentDesktop(idx)}
                  className={`h-2 rounded-full transition-all ${
                    currentDesktop === idx ? "w-6 bg-brand" : "w-2 bg-white/20"
                  }`}
                  aria-label={`Ir al grupo ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
