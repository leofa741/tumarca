'use client';

import { ArrowRight, MessageCircle, ChevronDown } from 'lucide-react';
import { trackClick } from '@/lib/trackClick';

const WA = (msg: string) => `https://wa.me/5491141461312?text=${encodeURIComponent(msg)}`;

export function CompanyHero() {
  return (
    <section className="relative w-full border-b border-[#243049]/50 bg-[#0B111B] pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Luz de fondo ambiental sutil y premium */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[#1F4FFF]/5 blur-[150px]" />
      
      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        {/* Badge institucional */}
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#243049] bg-[#121B2A]/80 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#8593A8]">
          Desarrollo de Software & Soluciones Digitales · Buenos Aires
        </span>

        {/* Título principal: Enfoque en el valor empresarial, no solo en la herramienta */}
        <h1 className="max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-white [font-family:var(--font-display)] md:text-6xl lg:text-7xl">
          Tecnología a medida que{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8EDF5] to-[#8593A8]">
            impulsa el crecimiento
          </span>{' '}
          de tu empresa.
        </h1>

        {/* Subtítulo: Orientado a usuarios de alta sofisticación (Memory 38) */}
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#A5B1C4] md:text-xl">
          Diseñamos y desarrollamos plataformas web, sistemas de gestión y soluciones digitales que centralizan tu operación. 
          Sin atajos, sin complejidad innecesaria, con total control de tus datos.
        </p>

        {/* CTAs Institucionales */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
      
          <a 
            href={WA('Hola, me gustaría conocer más sobre sus servicios de desarrollo a medida.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick('whatsapp_click', 'hero', 'Contactar por WhatsApp')}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E8EDF5]/20 bg-white/5 px-8 py-4 text-base font-semibold text-[#E8EDF5] transition-all hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C9BFF]"
          >
            <MessageCircle size={18} /> Hablemos de tu proyecto
          </a>
        </div>

        {/* Indicador de scroll sutil */}
        <div className="mt-16 animate-bounce text-[#8593A8]">
          <ChevronDown size={24} />
        </div>
      </div>
    </section>
  );
}