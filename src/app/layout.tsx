import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono, Playfair_Display, IBM_Plex_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import RegisterSW from "./register-sw";
import GlobalBackground from "@/components/GlobalBackground"; // Asegúrate de tener este archivo
import ScrollProgressBar from "@/components/scroolprogress/ScrollProgressBar";

// Fuentes originales (por compatibilidad)
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-playfair" });

// NUEVAS Fuentes Corporativas
const display = IBM_Plex_Sans({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Inter({ 
  subsets: ["latin"], 
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tu Marca AR | Diseño Web y Desarrollo de Software",
    template: "%s | Tu Marca AR"
  },
  description: "Transformamos tu negocio con branding estratégico, diseño web premium y marketing digital basado en datos. +50 marcas transformadas desde 2015. ¡Consultoría gratuita!",
  metadataBase: new URL("https://tumarca.ar"),
  // ... puedes agregar el resto de tu metadata aquí
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // ✅ ÚNICO <html> de toda la app. Inyectamos TODAS las variables de fuente.
    <html lang="es" className={`${display.variable} ${bodyFont.variable} ${geistSans.variable} ${geistMono.variable} ${playfair.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0B111B" /> {/* Actualizado al color oscuro */}

        {/* ✅ Google Analytics 4 (GA4) */}
        <Script
          id="gtag-ga4"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-EK2MHEC8C4"
        />

        {/* ✅ Inicialización combinada: GA4 + Google Ads */}
        <Script
          id="gtag-init-combined"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-EK2MHEC8C4');
              gtag('config', 'AW-18104438023');
            `,
          }}
        />
      </head>

      {/* ✅ ÚNICO <body> de toda la app. Aplicamos la fuente base y el tema oscuro */}
      <body className={`${bodyFont.className} bg-[#0B111B] text-[#E8EDF5] antialiased selection:bg-[#1F4FFF] selection:text-white`}>
        <RegisterSW />
        
        {/* Efectos globales que van fuera del flujo principal (z-0) */}
        <GlobalBackground />
        <ScrollProgressBar
          gradient="from-[#1F4FFF] to-[#7C9BFF]"
          opacity={0.9}
          className="shadow-lg shadow-[#1F4FFF]/20"
        />

        {/* Aquí se inyectan los layouts anidados (como site/layout.tsx) */}
        {children}
      </body>
    </html>
  );
}