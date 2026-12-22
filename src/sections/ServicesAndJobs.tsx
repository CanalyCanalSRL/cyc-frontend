import { FiAnchor, FiShield, FiTool, FiArrowRight } from "react-icons/fi";

const SERVICES = {
  operaciones: {
    label: "Operaciones y asistencia",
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
        title: "Mediciones con equipo de ultrasonido",
        description:
          "Control del espesor de cascos y cañerías para detectar desgaste o corrosión.",
      },
    ],
  },
};

export default function ServicesAndJobs() {
  return (
    <section id="services-and-jobs" className="section services-section">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">Servicios</p>
            <h2>Experiencia para cada<br className="desktop-break" /> operación.</h2>
          </div>
          <p>Trabajos subacuáticos, asistencia a embarcaciones y mantenimiento de infraestructura portuaria con personal y equipamiento propios.</p>
        </div>
        <div className="services-grid">
          {Object.values(SERVICES).map((service) => (
            <article className="service-card" data-reveal key={service.label}>
              <div className="service-icon" aria-hidden="true">{service.icon}</div>
              <h3>{service.label}</h3>
              <ul>
                {service.items.map((item) => (
                  <li key={item.title}>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <a className="text-link" href="#contact">Consultanos por tu próximo trabajo <FiArrowRight aria-hidden="true" /></a>
      </div>
    </section>
  );
}
