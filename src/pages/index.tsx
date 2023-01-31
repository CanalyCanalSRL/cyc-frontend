import Head from "next/head";
import Contacto from "./contacto";
import MainTitle from "./Main";
import Nosotros from "./nosotros";
import NuestrosTrabajos from "./Trabajos/nuestros-trabajos";
import TrabajosQueHacemos from "./Trabajos/que-hacemos";

export default function Home() {
  const title = `Salvamento y Buceo Canal y Canal SRL`;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={""} />
      </Head>
      <div className="w-full" id="#">
        <MainTitle />
      </div>
      <div className="w-full bg-blue py-10 pb-20" id="nosotros">
        <Nosotros />
      </div>
      <div className="w-full bg-white py-10" id="que-trabajos-hacemos">
        <TrabajosQueHacemos />
      </div>
      <div className="w-full bg-blue py-10 pb-20" id="nuestros-trabajos">
        <NuestrosTrabajos />
      </div>
      <div className="w-full bg-dark-800 py-10 pb-28" id="contacto">
        <Contacto />
      </div>
    </>
  );
}
