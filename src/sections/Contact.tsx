import {
  FiMapPin,
  FiClock,
  FiPhone,
  FiInstagram,
  FiMessageCircle,
} from "react-icons/fi";

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3157.699488024735!2d-57.53113542428498!3d-38.04999167191651!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584df2315e7831d%3A0x5768754565da6d49!2sAv.%20de%20los%20Pescadores%20772%2C%20B7600%20Mar%20del%20Plata%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1730300000000!5m2!1ses-419!2sar";

const PHONE = "+542235066941"; // para tel:
const WHATSAPP = "https://wa.me/542235066941"; // para wpp:
const INSTAGRAM = "https://www.instagram.com/cyc.salvamentoybuceo/";

export default function Contact() {
  return (
    <section id="contacto" className="bg-[var(--color-bg-soft)]/40 py-16">
      <div className="section max-w-6xl mx-auto">
        {/* header */}
        <header className="mb-10 text-center flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand)]">
            Contacto
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">Ponete en contacto</h2>
          <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base">
            Estamos en la zona portuaria de Mar del Plata. Llamanos, escribinos
            por WhatsApp o encontranos en Instagram.
          </p>
        </header>

        {/* layout */}
        <div className="grid gap-6 md:grid-cols-[0.9fr,1.1fr] items-stretch">
          {/* panel izquierdo */}
          <div className="flex flex-col gap-4">
            {/* dirección (no clickeable) */}
            <div className="flex items-center gap-4 rounded-2xl bg-[var(--color-bg-soft)]/60 border border-white/5 px-4 py-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-brand)]/15 flex items-center justify-center text-[var(--color-brand)]">
                <FiMapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                  Dirección
                </p>
                <p className="text-sm md:text-base font-medium text-white">
                  Av. de los Pescadores 772, Mar del Plata
                </p>
              </div>
            </div>

            {/* horario (no clickeable) */}
            <div className="flex items-center gap-4 rounded-2xl bg-[var(--color-bg-soft)]/60 border border-white/5 px-4 py-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-brand)]/15 flex items-center justify-center text-[var(--color-brand)]">
                <FiClock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                  Horario de atención
                </p>
                <p className="text-sm md:text-base font-medium text-white">
                  8:00 – 18:00
                </p>
              </div>
            </div>

            {/* teléfono (clic: llamar) */}
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-4 rounded-2xl bg-[var(--color-bg-soft)]/60 border border-white/5 px-4 py-4 transition hover:border-[var(--color-brand)]/50"
            >
              <div className="w-10 h-10 rounded-full bg-[var(--color-brand)]/15 flex items-center justify-center text-[var(--color-brand)]">
                <FiPhone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                  Llamar
                </p>
                <p className="text-sm md:text-base font-medium text-white">
                  +54 223 506 6941
                </p>
              </div>
            </a>

            {/* whatsapp (clic: abrir wpp directo) */}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-[var(--color-bg-soft)]/60 border border-white/5 px-4 py-4 transition hover:border-[var(--color-brand)]/50"
            >
              <div className="w-10 h-10 rounded-full bg-[var(--color-brand)]/15 flex items-center justify-center text-[var(--color-brand)]">
                <FiMessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                  WhatsApp
                </p>
                <p className="text-sm md:text-base font-medium text-white">
                  Chatear ahora
                </p>
              </div>
            </a>

            {/* instagram (clic: abre nueva pestaña) */}
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-[var(--color-bg-soft)]/60 border border-white/5 px-4 py-4 transition hover:border-[var(--color-brand)]/50"
            >
              <div className="w-10 h-10 rounded-full bg-[var(--color-brand)]/15 flex items-center justify-center text-[var(--color-brand)]">
                <FiInstagram className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                  Instagram
                </p>
                <p className="text-sm md:text-base font-medium text-white">
                  @cyc.salvamentoybuceo
                </p>
              </div>
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden bg-bg-soft/40 border border-white/5 min-h-[280px]">
            <iframe
              title="Ubicación CYC Salvamento y Buceo"
              src={MAP_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "280px" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
