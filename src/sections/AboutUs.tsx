import Card from "@/components/Card";

const ABOUT_US = [
  {
    src: "/images/us/COMIENZOS-DE-JORGE-.webp",
    title: "Fundación",
    description:
      "La empresa Salvamento y Buceo Canal y Canal SRL inició sus actividades el día 02 de mayo de 2003.",
  },
  {
    src: "/images/us/george.webp",
    title: "Hector Jorge Canal",
    description: "Socio gerente de la empresa mencionada. Perito Naval 45-B",
  },
  {
    src: "/images/us/camioneta.jpeg",
    title: "Recorrido",
    description: "Larga trayectoria en el puerto de Mar del Plata.",
  },
  {
    src: "/images/us/george-sea.jpeg",
    title: "Historia",
    description: "En 1978 fundó la empresa Toledo y Canal SRL",
  },
];

export default function AboutUs() {
  return (
    <section id="us" className=" bg-bg mt-8">
      <div className="mx-auto max-w-6xl px-4 md:px-0">
        <header className="mb-10 text-center flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-brand">
            Nosotros
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">Quiénes somos</h2>
          <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
            Operaciones subacuáticas, asistencia en muelles y tareas de
            mantenimiento portuario con personal propio y equipamiento
            especializado.
          </p>
        </header>

        {/* ─────────────── MOBILE ─────────────── */}
        <div className="md:hidden mt-6 flex flex-col gap-3">
          {ABOUT_US.map((card, idx) => (
            <div
              key={card.title}
              className="rounded-2xl bg-bg-soft/70 border border-white/5 px-4 py-4 min-h-[120px]"
            >
              <div className="flex gap-3 items-start">
                <div className="mt-1 w-2.5 h-2.5 rounded-full bg-brand flex-none" />
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-white mb-1 leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed whitespace-normal wrap-break-word">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ─────────────── DESKTOP ─────────────── */}
        <div className="hidden md:grid md:grid-cols-4 md:gap-6 mt-10">
          {ABOUT_US.map((card) => (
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
