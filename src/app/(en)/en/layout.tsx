import { getPageMetadata } from "@/data/metadata";
import "@/styles/index.css";

export const metadata = getPageMetadata("en");

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
