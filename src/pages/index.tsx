import Head from "next/head";
import ServicesAndJobs from "@/sections/ServicesAndJobs";
import Contact from "@/sections/Contact";
import AboutUs from "@/sections/AboutUs";
import Hero from "@/sections/Hero";
import OurJobs from "@/sections/OurJobs";

export default function Home() {
  const title = `Salvamento y Buceo Canal y Canal SRL`;
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={""} />
        <link rel="icon" href="/ancla.ico" />
      </Head>
      <Hero />
      <AboutUs />
      <ServicesAndJobs />
      <OurJobs />
      <Contact />
    </>
  );
}
