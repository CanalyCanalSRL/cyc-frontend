import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import "@/styles/index.css";

const DESCRIPTION = "Buceo profesional, salvamento, inspecciones subacuáticas y mantenimiento portuario. Canal y Canal SRL, Mar del Plata, Argentina.";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.url),
  title: "Canal y Canal SRL | Salvamento y buceo profesional",
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: { icon: "/ancla.ico" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: COMPANY.name,
    title: "Canal y Canal SRL | Salvamento y buceo profesional",
    description: DESCRIPTION,
    images: [{ url: "/images/works/mantenimiento-ypf-ushuaia.webp", width: 1600, height: 1200, alt: "Operación de buceo de Canal y Canal en Ushuaia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Canal y Canal SRL | Salvamento y buceo profesional",
    description: DESCRIPTION,
    images: ["/images/works/mantenimiento-ypf-ushuaia.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-AR"><body>{children}</body></html>;
}
