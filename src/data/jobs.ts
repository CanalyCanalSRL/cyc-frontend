import type { Locale } from "./content";

const JOBS = [
  {
    src: "/images/works/mantenimiento-ypf-ushuaia.webp",
    title: { es: "Mantenimiento para YPF", en: "Maintenance work for YPF" },
    location: "Ushuaia, Tierra del Fuego",
  },
  {
    src: "/images/works/buceo-nihuiles.webp",
    title: { es: "Trabajos de buceo en dique Los Nihuiles", en: "Diving work at Los Nihuiles Dam" },
    location: "San Rafael, Mendoza",
  },
  {
    src: "/images/works/hundimiento-emisario-submarino.webp",
    title: { es: "Buceo para hundimiento de cañerías en emisario submarino", en: "Diving support for submerging subsea outfall pipelines" },
    location: "Mar del Plata, Buenos Aires",
  },
  {
    src: "/images/works/buceo-buque-spi.webp",
    title: { es: "Buceo para recalce de buque en dique flotante SPI", en: "Diving support for vessel reblocking at the SPI floating dock" },
    location: "Mar del Plata, Buenos Aires",
  },
  {
    src: "/images/works/inspeccion-casco-pesquero.webp",
    title: { es: "Inspección de casco en buque pesquero en muelle", en: "Hull inspection of a fishing vessel alongside the quay" },
    location: "Ushuaia, Tierra del Fuego",
  },
  {
    src: "/images/works/inspeccion-casco-buque-ultrasonido.webp",
    title: { es: "Inspección por ultrasonido del casco en buque explorador de petróleo", en: "Ultrasonic hull inspection of an oil exploration vessel" },
    location: "Mar del Plata, Buenos Aires",
  },
  {
    src: "/images/works/Ushuaia-orion.webp",
    title: { es: "Relevamiento subacuático y medición de espesores en muelle Planta Orión", en: "Underwater survey and thickness measurement at the Planta Orión pier" },
    location: "Ushuaia, Tierra del Fuego",
  },
  {
    src: "/images/works/nihuil-mendoza.webp",
    title: { es: "Buceo en instalaciones de la Central Hidroeléctrica Nihuil I", en: "Diving work at the Nihuil I Hydroelectric Power Plant" },
    location: "San Rafael, Mendoza",
  },
  {
    src: "/images/works/reflotamiento-nueva-virgen.webp",
    title: { es: "Reflotamiento del buque Nueva Virgen de Luján", en: "Refloating of the vessel Nueva Virgen de Luján" },
    location: "Lavalle, Buenos Aires",
  },
  {
    src: "/images/works/emisario-mdp.webp",
    title: { es: "Mantenimiento de emisario submarino en puerto", en: "Maintenance of a submarine outfall in port" },
    location: "Mar del Plata, Buenos Aires",
  },
  {
    src: "/images/works/ushuaia-bahia-golondrina.webp",
    title: { es: "Instalación de emisario submarino", en: "Submarine outfall installation" },
    location: "Ushuaia, Tierra del Fuego",
  },
  {
    src: "/images/works/draga-idun-r.webp",
    title: { es: "Operación de Draga Idun R", en: "Operation of the Idun R dredger" },
    location: "Mar del Plata, Buenos Aires",
  },
];

export function getJobs(locale: Locale) {
  return JOBS.map((job) => ({ ...job, title: job.title[locale] }));
}

export type Job = ReturnType<typeof getJobs>[number];
