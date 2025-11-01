// src/components/Card/Card.tsx
import Image from "next/image";
import { FiMapPin } from "react-icons/fi";

type CardVariant = "default" | "compact" | "compactImage" | "showcase";

type CardProps = {
  src?: string;
  title: string;
  description?: string;
  showLocationIcon?: boolean;
  variant?: CardVariant;
  /** Solo para mobile: reduce alto/imagen/espaciados (no afecta Desktop) */
  compactMobile?: boolean;
};

const Card = ({
  src,
  title,
  description,
  showLocationIcon = false,
  variant = "default",
  compactMobile = false,
}: CardProps) => {
  // 1) Card chica sin imagen (para WhatWeDo)
  if (variant === "compact") {
    return (
      <div className="w-full rounded-2xl bg-[var(--color-bg-soft)]/70 border border-white/5 px-5 py-4 flex flex-col gap-2 min-h-[150px]">
        <h2 className="text-lg font-semibold tracking-wide">{title}</h2>
        {description ? (
          <p className="text-sm text-white/75 leading-relaxed">
            {showLocationIcon ? (
              <span className="inline-flex items-center gap-2">
                <FiMapPin className="shrink-0" />
                {description}
              </span>
            ) : (
              description
            )}
          </p>
        ) : null}
      </div>
    );
  }

  // 2) Card con imagen ARRIBA (para "Tareas realizadas")
  if (variant === "compactImage") {
    const hasLocation =
      typeof description === "string" && description.trim().length > 0;

    return (
      <div className="w-full h-[380px] md:h-[390px] rounded-2xl bg-[var(--color-bg-soft)]/80 border border-white/5 overflow-hidden flex flex-col">
        {/* imagen un poco más grande */}
        <div className="relative h-[220px] md:h-[230px] w-full flex-none">
          <Image
            src={src ?? "/images/placeholder.webp"}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        </div>

        {/* contenido */}
        <div className="flex-1 bg-[var(--color-bg-soft)]/90 px-5 pt-4 pb-5 flex flex-col gap-2">
          {/* título con altura fija para alinear descripciones */}
          <div className="min-h-[4.5rem] md:min-h-[4.2rem] flex items-start">
            <h2 className="text-base md:text-lg font-semibold leading-tight break-words">
              {title}
            </h2>
          </div>

          {/* ubicación / descripción */}
          {hasLocation ? (
            <p className="text-sm text-white/70 leading-relaxed inline-flex items-center gap-2 min-h-[1.75rem]">
              <FiMapPin className="shrink-0" />
              {description}
            </p>
          ) : (
            <p className="text-sm text-transparent min-h-[1.75rem]">.</p>
          )}
        </div>
      </div>
    );
  }

  // 3) Card grande sin flip (para "Nosotros")
  if (variant === "showcase") {
    const hasDescription =
      typeof description === "string" && description.trim().length > 0;

    const wrapperHeights = compactMobile
      ? "h-[360px] md:h-[500px]"
      : "h-[460px] md:h-[500px]";

    const imageHeights = compactMobile ? "h-44 md:h-64" : "h-60 md:h-64";

    const contentPadding = compactMobile ? "px-4 pt-3 pb-4" : "px-5 pt-4 pb-6";

    const titleBlockHeights = compactMobile
      ? "min-h-[3.6rem] max-h-[3.6rem]"
      : "min-h-[6.2rem] max-h-[6.2rem]";

    const titleClasses = compactMobile
      ? "text-base md:text-xl"
      : "text-xl md:text-xl";

    const descClamp = compactMobile
      ? "line-clamp-3 min-h-[3.6rem]"
      : "line-clamp-5 min-h-[5.5rem]";

    return (
      <div
        className={`w-full ${wrapperHeights} rounded-2xl bg-[var(--color-bg-soft)]/80 border border-white/5 overflow-hidden flex flex-col`}
      >
        {/* imagen */}
        <div className={`relative w-full flex-none ${imageHeights}`}>
          <Image
            src={src ?? "/images/placeholder.webp"}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        </div>

        {/* contenido */}
        <div
          className={`flex-1 bg-[var(--color-bg-soft)]/95 ${contentPadding} flex flex-col gap-3`}
        >
          <div className={`${titleBlockHeights} overflow-hidden`}>
            <h2
              className={`${titleClasses} font-semibold tracking-wide leading-tight break-words`}
            >
              {title}
            </h2>
          </div>

          {hasDescription ? (
            <p
              className={`text-sm md:text-base text-white/80 leading-relaxed ${descClamp}`}
            >
              {showLocationIcon ? (
                <span className="inline-flex items-center gap-2">
                  <FiMapPin className="shrink-0" />
                  {description}
                </span>
              ) : (
                description
              )}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  // 4) Card por defecto con flip
  return (
    <div className="group relative h-[340px] w-full max-w-sm [perspective:1000px]">
      <div className="relative h-full w-full rounded-2xl bg-[var(--color-bg-soft)] shadow-lg transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* cara frontal */}
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl [backface-visibility:hidden]">
          <div className="relative h-1/2 w-full">
            <Image
              src={src ?? "/images/placeholder.webp"}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 400px"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/0 to-[var(--color-bg-soft)]" />
          </div>
          <div className="flex-1 p-5 flex flex-col gap-3">
            <h2 className="text-xl font-semibold tracking-wide">{title}</h2>
            {description ? (
              <p className="text-sm text-white/80 max-h-24 overflow-hidden text-ellipsis">
                {description}
              </p>
            ) : null}
          </div>
        </div>
        {/* cara trasera */}
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-[var(--color-bg)]/95 px-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="flex flex-col items-center gap-4">
            <h3 className="text-2xl font-bold tracking-wide">{title}</h3>
            {description ? (
              <div className="flex items-center gap-2">
                {showLocationIcon ? <FiMapPin className="shrink-0" /> : null}
                <p className="text-base">{description}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export { Card };
export default Card;
