import { Playfair_Display, Inter } from 'next/font/google';
import type { Metadata } from "next";
import ContactSection from '@/components/ContactSection';

// Configuración de fuentes para toda la página
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Contacto | TuMarca.ar',
  description: 'Ponete en contacto con nosotros para desarrollar el software a medida que tu empresa necesita. Soluciones web, sistemas de gestión y automatización.',
  openGraph: {
    title: 'Contacto | TuMarca.ar',
    description: 'Hablemos sobre tu próximo proyecto. Desarrollo de software, diseño web y estrategias digitales a medida.',
    images: [
      {
        url: 'https://www.tumarca.ar/marca-2-ar.png',
        width: 800,
        height: 600,
        alt: 'TuMarca.ar - Contacto',
      },
    ],
  },
};

export default function ContactPage() {
  return (
    // El wrapper 'main' asegura que el fondo y las fuentes se apliquen correctamente 
    // a toda la página, complementando el diseño de ContactSection.
    <main className={`min-h-screen bg-[#0B111B] text-[#E8EDF5] overflow-x-hidden ${playfair.variable} ${inter.variable} [font-family:var(--font-inter)]`}>
      
      {/* 
        Nota: El componente <ContactSection /> ya incluye su propio <VisitTracker pageName="contact" />,
        por lo que no es necesario duplicarlo aquí. Mantenemos este archivo limpio y delegamos 
        la lógica visual al componente.
      */}
      <ContactSection />
      
    </main>
  );
}