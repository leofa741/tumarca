import HomeContent from "@/components/home/HomeContent";
import type { Metadata } from "next";

const title = "Sistemas de gestión a medida para pymes y e-commerce";
const description =
  "Desarrollo sistemas de gestión a medida: presupuestos, pedidos, stock y pagos en un solo panel. Para tiendas online, inmobiliarias y pymes en Argentina.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Tu Marca AR` },
  description,
  keywords: [
    "sistema de gestión a medida",
    "software a medida Argentina",
    "sistema de stock",
    "sistema de presupuestos y pedidos",
    "sistema para inmobiliarias",
    "desarrollo de sistemas Buenos Aires",
  ],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://tumarca.ar",
    siteName: "Tu Marca AR",
    title: `${title} | Tu Marca AR`,
    description,
    images: [{ url: "/logo-n.jpg", width: 1200, height: 630, alt: "Tu Marca AR" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Tu Marca AR`,
    description,
    images: ["/logo-n.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  alternates: { canonical: "https://tumarca.ar" },
  metadataBase: new URL("https://tumarca.ar"),
};

export default function HomePage() {
  return <HomeContent />;
}