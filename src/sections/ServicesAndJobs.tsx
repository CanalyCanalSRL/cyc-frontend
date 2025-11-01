import { useState } from "react";
import { FiAnchor, FiShield, FiTool } from "react-icons/fi";

const DATA = {
  operaciones: {
    label: "Operaciones y asistencia",
    short: "Buceo, fondeo, apoyo",
    icon: <FiAnchor className="w-5 h-5" />,
    items: [
      {
        title: "Asistencia de buceo en general",
        description:
          "Operaciones subacuáticas de baja y media complejidad con equipo propio.",
      },
      {
        title: "Asistencia a embarcaciones fuera de costa",
        description:
          "Soporte a unidades que requieren intervención en zona de fondeo o mar abierto.",
      },
      {
        title: "Sellado de vías de agua",
        description:
          "Colocación de parches, tapones o soluciones temporales en casco.",
      },
      {
        title: "Limpieza de casco y hélice",
        description:
          "Retiro de incrustaciones para mejorar desempeño y consumo.",
      },
    ],
  },
  inspecciones: {
    label: "Inspecciones y documentación",
    short: "Relevamientos y registro",
    icon: <FiShield className="w-5 h-5" />,
    items: [
      {
        title: "Inspecciones completas",
        description:
          "Relevamiento del casco, hélices, timón y estructuras sumergidas.",
      },
      {
        title: "Filmaciones subacuáticas",
        description:
          "Registro en video para pericias, informes técnicos o documentación de obra.",
      },
      {
        title: "Emisión de certificados de navegabilidad",
        description:
          "Documentación posterior a la inspección según la normativa vigente.",
      },
      {
        title: "Inspecciones de estructuras portuarias",
        description: "Relevamiento de muelles, dársenas y obras marítimas.",
      },
    ],
  },
  soporte: {
    label: "Soporte y mantenimiento",
    short: "Obras y reparaciones",
    icon: <FiTool className="w-5 h-5" />,
    items: [
      {
        title: "Colocación de ánodos de sacrificio",
        description:
          "Instalación y recambio para protección catódica en embarcaciones y muelles.",
      },
      {
        title: "Corte y soldadura bajo agua",
        description:
          "Intervenciones específicas en estructuras metálicas sumergidas.",
      },
      {
        title: "Asistencia en remolques",
        description: "Apoyo al movimiento y aseguramiento de embarcaciones.",
      },
      {
        title: "Trabajos de obra en general",
        description:
          "Soporte a obras portuarias y mantenimiento en muelles y dársenas.",
      },
    ],
  },
};

type CategoryKey = keyof typeof DATA;

export default function ServicesAndJobs() {
  const [category, setCategory] = useState<CategoryKey>("operaciones");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const current = DATA[category];

  return (
    <section id="services-and-jobs" className=" bg-bg mt-16">
      <div className="mx-auto max-w-6xl px-4 md:px-0">
        <header className="mb-10 text-center flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-brand">
            Qué hacemos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Servicios y trabajos
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
            Operaciones subacuáticas, asistencia en muelles y tareas de
            mantenimiento portuario con personal propio y equipamiento
            especializado.
          </p>
        </header>

        {/* ─────────────── MOBILE ─────────────── */}
        <div className="md:hidden flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            {(Object.keys(DATA) as CategoryKey[]).map((key) => {
              const c = DATA[key];
              const isActive = key === category;
              return (
                <button
                  key={key}
                  onClick={() => setCategory(key)}
                  className={`w-full flex items-center gap-3 rounded-2xl px-4 py-3 border transition ${
                    isActive
                      ? "bg-bg-soft/70 border-brand/70"
                      : "bg-bg-soft/30 border-white/5"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isActive
                        ? "bg-brand text-white"
                        : "bg-white/5 text-white/70"
                    }`}
                  >
                    {c.icon}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold leading-tight">
                      {c.label}
                    </p>
                    <p className="text-xs text-white/50">{c.short}</p>
                  </div>
                  {/* puntito que marca la activa */}
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? "bg-brand" : "bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <ul className="flex flex-col gap-3">
            {current.items.map((it) => (
              <li
                key={it.title}
                className="rounded-2xl bg-bg-soft/70 border border-white/10 px-4 py-4"
              >
                <h3 className="text-base font-semibold leading-tight mb-2">
                  {it.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {it.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* ─────────────── DESKTOP ─────────────── */}
        <div className="hidden md:block">
          <div className="flex justify-center gap-3 mb-8">
            {(Object.keys(DATA) as CategoryKey[]).map((key) => {
              const isActive = key === category;
              return (
                <button
                  key={key}
                  onClick={() => {
                    setCategory(key);
                    setSelectedIndex(0);
                  }}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-brand text-white"
                      : "bg-white/5 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {DATA[key].icon}
                  {DATA[key].label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 grid-cols-[1.1fr,0.9fr]">
            <div className="flex flex-col gap-3">
              {current.items.map((item, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={item.title}
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-full text-left rounded-2xl px-5 py-4 bg-bg-soft/50 border border-transparent hover:border-brand/40 transition-all ${
                      isActive ? "bg-bg-soft border-brand/60" : ""
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="mt-2 h-2 w-2 rounded-full bg-brand shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-sm text-white/50 mt-1 line-clamp-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
