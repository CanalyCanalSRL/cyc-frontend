"use client";

import { useState } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiMapPin, FiX } from "react-icons/fi";
import { COMPANY } from "@/data/company";
import type { COPY, LocaleProps } from "@/data/content";

const MAP_EMBED = "https://www.google.com/maps?q=Av.%20de%20los%20Pescadores%20772%2C%20Mar%20del%20Plata&output=embed";

export default function LocationMap({ locale, copy }: LocaleProps & { copy: typeof COPY.es.contact.map }) {
  const [showMap, setShowMap] = useState(false);

  return (
    <div className="map-card" data-reveal="right">
      <div className="map-preview" id="contact-map">
        {showMap ? (
          <iframe src={`${MAP_EMBED}&hl=${locale}`} title={copy.title} referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <Image src="/images/us/camioneta.jpeg" alt={copy.imageAlt} fill sizes="(max-width: 850px) 100vw, 50vw" />
        )}
        <button className={`button map-button${showMap ? " map-button-open" : ""}`} type="button" aria-expanded={showMap} aria-controls="contact-map" onClick={() => setShowMap((value) => !value)}>
          {showMap ? <FiX aria-hidden="true" /> : <FiMapPin aria-hidden="true" />}
          {showMap ? copy.close : copy.show}
        </button>
      </div>
      <a className="map-address" href={COMPANY.map} target="_blank" rel="noreferrer">
        <FiMapPin aria-hidden="true" />
        <div><strong>{COMPANY.address}</strong><span>{copy.directions}</span></div>
        <FiArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}
