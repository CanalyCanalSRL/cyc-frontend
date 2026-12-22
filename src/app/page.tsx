import Hero from "@/sections/Hero";
import ServicesAndJobs from "@/sections/ServicesAndJobs";
import OurJobs from "@/sections/OurJobs";
import AboutUs from "@/sections/AboutUs";
import Contact from "@/sections/Contact";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import { COMPANY } from "@/data/company";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.name,
    url: COMPANY.url,
    image: COMPANY.url + "/images/works/mantenimiento-ypf-ushuaia.webp",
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
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <ServicesAndJobs />
        <OurJobs />
        <AboutUs />
        <Contact />
      </main>
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
