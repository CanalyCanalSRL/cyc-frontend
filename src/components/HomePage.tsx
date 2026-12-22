import Hero from "@/sections/Hero";
import ServicesAndJobs from "@/sections/ServicesAndJobs";
import OurJobs from "@/sections/OurJobs";
import AboutUs from "@/sections/AboutUs";
import Contact from "@/sections/Contact";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import { COMPANY } from "@/data/company";
import { COPY, type LocaleProps } from "@/data/content";
import { getJobs } from "@/data/jobs";

export default function HomePage({ locale }: LocaleProps) {
  const copy = COPY[locale];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.name,
    description: copy.meta.description,
    url: COMPANY.url,
    image: COMPANY.url + "/images/us/camioneta.jpeg",
    telephone: COMPANY.phone,
    email: COMPANY.email,
    foundingDate: "2003-05-02",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. de los Pescadores 772",
      addressLocality: "Mar del Plata",
      addressRegion: "Buenos Aires",
      addressCountry: "AR",
    },
    sameAs: [COMPANY.instagram],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#contenido">{copy.navigation.skipLink}</a>
      <SiteHeader locale={locale} />
      <main id="contenido">
        <Hero locale={locale} />
        <ServicesAndJobs locale={locale} />
        <OurJobs copy={copy.work} allJobs={getJobs(locale)} />
        <AboutUs locale={locale} />
        <Contact locale={locale} />
      </main>
      <SiteFooter locale={locale} />
      <ScrollReveal />
    </>
  );
}
