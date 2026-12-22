export const SERVICES = [
  {
    id: "operations",
    es: {
      label: "Operaciones y asistencia",
      items: [
        { title: "Asistencia de buceo en general", description: "Operaciones subacuáticas de baja y media complejidad con equipo propio." },
        { title: "Asistencia a embarcaciones fuera de costa", description: "Soporte a unidades que requieren intervención en zona de fondeo o mar abierto." },
        { title: "Sellado de vías de agua", description: "Colocación de parches, tapones o soluciones temporales en casco." },
        { title: "Limpieza de casco y hélice", description: "Retiro de incrustaciones para mejorar desempeño y consumo." },
      ],
    },
    en: {
      label: "Operations and assistance",
      items: [
        { title: "General diving assistance", description: "Underwater operations of low to medium complexity using our own equipment." },
        { title: "Offshore vessel assistance", description: "Support for vessels requiring intervention at anchorage or in open water." },
        { title: "Hull leak sealing", description: "Installation of patches, plugs or temporary hull repairs." },
        { title: "Hull and propeller cleaning", description: "Removal of marine growth to improve performance and fuel efficiency." },
      ],
    },
  },
  {
    id: "inspections",
    es: {
      label: "Inspecciones y documentación",
      items: [
        { title: "Inspecciones completas", description: "Relevamiento del casco, hélices, timón y estructuras sumergidas." },
        { title: "Filmaciones subacuáticas", description: "Registro en video para pericias, informes técnicos o documentación de obra." },
        { title: "Emisión de certificados de navegabilidad", description: "Documentación posterior a la inspección según la normativa vigente." },
        { title: "Inspecciones de estructuras portuarias", description: "Relevamiento de muelles, dársenas y obras marítimas." },
      ],
    },
    en: {
      label: "Inspections and documentation",
      items: [
        { title: "Comprehensive inspections", description: "Surveying of hulls, propellers, rudders and submerged structures." },
        { title: "Underwater videography", description: "Video recordings for expert assessments, technical reports or construction documentation." },
        { title: "Issuance of seaworthiness certificates", description: "Post-inspection documentation in accordance with applicable regulations." },
        { title: "Port infrastructure inspections", description: "Surveys of quays, docks and marine structures." },
      ],
    },
  },
  {
    id: "maintenance",
    es: {
      label: "Soporte y mantenimiento",
      items: [
        { title: "Colocación de ánodos de sacrificio", description: "Instalación y recambio para protección catódica en embarcaciones y muelles." },
        { title: "Corte y soldadura bajo agua", description: "Intervenciones específicas en estructuras metálicas sumergidas." },
        { title: "Asistencia en remolques", description: "Apoyo al movimiento y aseguramiento de embarcaciones." },
        { title: "Mediciones con equipo de ultrasonido", description: "Control del espesor de cascos y cañerías para detectar desgaste o corrosión." },
      ],
    },
    en: {
      label: "Support and maintenance",
      items: [
        { title: "Sacrificial anode installation", description: "Installation and replacement for cathodic protection on vessels and piers." },
        { title: "Underwater cutting and welding", description: "Specialised work on submerged metal structures." },
        { title: "Towing assistance", description: "Support for vessel movement and securing." },
        { title: "Ultrasonic thickness measurements", description: "Measurement of hull and pipe thickness to detect wear or corrosion." },
      ],
    },
  },
] as const;
