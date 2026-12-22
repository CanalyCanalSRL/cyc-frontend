import { getPageMetadata } from "@/data/metadata";
import "@/styles/index.css";

export const metadata = getPageMetadata("es");

export default function SpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-AR"><body>{children}</body></html>;
}
