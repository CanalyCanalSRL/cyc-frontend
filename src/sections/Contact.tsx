import {
  FiMapPin,
  FiClock,
  FiPhone,
  FiMessageCircle,
  FiInstagram,
  FiMail,
} from "react-icons/fi";

const MAP_EMBED =
  "https://www.google.com/maps?q=Av.%20de%20los%20Pescadores%20772%2C%20Mar%20del%20Plata&output=embed";

const infoBlocks = [
  {
    icon: <FiMapPin className="text-brand" size={26} />,
    label: "Dirección",
    value: "Av. de los Pescadores 772, Mar del Plata",
  },
  {
    icon: <FiClock className="text-brand" size={26} />,
    label: "Horario de atención",
    value: "9:00 – 17:00",
  },
  {
    icon: <FiMail className="text-brand" size={26} />,
    label: "Mail de contacto",
    value: "canalgisela@hotmail.com",
  },
  {
    icon: <FiPhone className="text-brand" size={26} />,
    label: "Llamar - Jorge Canal",
    value: "+54 223 535 6866",
    href: "tel:+542235356866",
  },
  {
    icon: <FiMessageCircle className="text-brand" size={26} />,
    label: "WhatsApp",
    value: "Chatear ahora",
    href: "https://wa.me/542235066941",
  },
  {
    icon: <FiInstagram className="text-brand" size={26} />,
    label: "Instagram",
    value: "@cyc.salvamentoybuceo",
    href: "https://www.instagram.com/cyc.salvamentoybuceo",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-bg mt-16 mb-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-12">
          <p className="uppercase tracking-[0.35em] text-brand text-sm mb-2">
            Contacto
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-3">
            Ponete en contacto
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Estamos en la zona portuaria de Mar del Plata. Llamanos, escribinos
            por WhatsApp o encontranos en Instagram.
          </p>
        </div>

        <div className="flex flex-col gap-10 md:flex-row md:items-center">
          <div className="flex-1 space-y-4">
            {infoBlocks.map((item, index) => {
              const Wrapper = item.href ? "a" : "div";
              return (
                <Wrapper
                  key={index}
                  href={item.href}
                  target={item.href ? "_blank" : undefined}
                  rel={item.href ? "noreferrer" : undefined}
                  className="flex items-center gap-4 rounded-3xl bg-bg-soft/65 border border-white/5 px-5 py-4 hover:bg-bg-soft/90 transition-colors"
                >
                  <div className="w-11 h-11 rounded-2xl bg-black/10 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="uppercase text-[0.65rem] tracking-[0.32em] text-white/55 mb-1">
                      {item.label}
                    </p>
                    <p className="text-white text-sm md:text-base">
                      {item.value}
                    </p>
                  </div>
                </Wrapper>
              );
            })}
          </div>
          <div className="w-full md:w-[420px] lg:w-[460px] shrink-0 md:self-center">
            <div className="rounded-2xl overflow-hidden bg-black/10 shadow-lg">
              <iframe
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[260px] md:h-[360px] lg:h-[380px] border-0"
                title="Ubicación Canal y Canal SRL"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
