'use client';

import { IBM_Plex_Sans } from 'next/font/google';
import { Mail, MessageSquare, Clock, ArrowUpRight, ArrowDown } from 'lucide-react';
import FormContact from './FormContact';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';

const display = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const channel =
  'group flex items-center gap-4 rounded-3xl border-2 border-[#070B12] p-5 text-[#070B12] shadow-[6px_6px_0_#1F4FFF] transition-all duration-300';
const icon =
  'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#070B12]';

export default function ContactSection() {
  const { ref: contactSectionRef } = useSectionTracker({
    sectionId: 'contacto-principal',
    sectionName: 'Sección de Contacto',
    minReadTime: 3000,
  });

  return (
    <section
      ref={contactSectionRef}
      className={`${display.variable} relative isolate w-full overflow-x-clip bg-[#070B12] px-4 pb-24 pt-28 text-[#E8EDF5] md:px-6 md:pt-36`}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="pointer-events-none absolute left-0 top-0 -z-10 h-[350px] w-full max-w-[550px] rounded-full bg-[#1F4FFF]/25 blur-[90px] md:h-[550px] md:blur-[140px]" />

      <VisitTracker pageName="contact" />

      <div className="mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Izquierda: mensaje y canales */}
        <div className="min-w-0">
          <div className="mb-8 inline-flex -rotate-2 items-center gap-2 border-2 border-[#C6F24E] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#C6F24E]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#C6F24E] motion-reduce:animate-none" />
            Contacto
          </div>

          <h1 className="text-5xl font-bold leading-[0.95] tracking-tighter text-white [font-family:var(--font-display)] md:text-7xl">
            Estamos{' '}
            <span className="text-transparent [-webkit-text-stroke:2px_#E8EDF5]">listos para</span>{' '}
            <span className="mt-3 inline-block -rotate-2 bg-[#C6F24E] px-4 py-2 text-[#070B12] shadow-[10px_10px_0_#1F4FFF]">
              escucharte
            </span>
          </h1>

          <p className="mt-9 max-w-lg text-lg leading-relaxed text-[#A5B1C4]">
            ¿Tenés un proyecto en mente o querés potenciar tu marca con tecnología a medida?
            Hablemos. Estamos aquí para acompañarte en cada paso.
          </p>

          <a href="#formulario" className="mt-6 inline-flex items-center gap-2 font-semibold text-[#C6F24E] lg:hidden">
            Ir al formulario <ArrowDown size={18} />
          </a>

          <div className="mt-10 space-y-4">
            <a
              href="https://wa.me/5491141461312"
              target="_blank"
              rel="noopener noreferrer"
              className={`${channel} bg-[#C6F24E] hover:translate-x-1 hover:translate-y-1 hover:shadow-none`}
            >
              <span className={`${icon} text-[#C6F24E]`}><MessageSquare size={24} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-bold [font-family:var(--font-display)]">WhatsApp</span>
                <span className="block text-sm opacity-75">+54 9 11 4146-1312</span>
              </span>
              <ArrowUpRight size={30} className="shrink-0 transition-transform duration-300 group-hover:rotate-45" />
            </a>

            <a
              href="mailto:hola@tumarca.ar"
              className={`${channel} bg-[#E8EDF5] hover:translate-x-1 hover:translate-y-1 hover:shadow-none`}
            >
              <span className={`${icon} text-[#E8EDF5]`}><Mail size={24} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-bold [font-family:var(--font-display)]">Envianos un mail</span>
                <span className="block break-all text-sm opacity-75">hola@tumarca.ar</span>
              </span>
              <ArrowUpRight size={30} className="shrink-0 transition-transform duration-300 group-hover:rotate-45" />
            </a>

            <div className="flex items-center gap-4 rounded-3xl border border-white/15 bg-white/[0.03] p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F4FFF]/20 text-[#7C9BFF]"><Clock size={24} /></span>
              <div>
                <h3 className="font-bold text-white [font-family:var(--font-display)]">Horario de atención</h3>
                <p className="text-sm text-[#A5B1C4]">
                  Lunes a Viernes · <span className="font-medium text-[#E8EDF5]">9:00 a 18:00 hs</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Derecha: formulario */}
        <div id="formulario" className="min-w-0 scroll-mt-24">
          <div className="relative">
            <div aria-hidden className="absolute inset-0 rotate-2 rounded-[2rem] bg-[#1F4FFF]" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#0D1522]">
              <div className="bg-[#1F4FFF] p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6F24E]">Escribinos</p>
                <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white [font-family:var(--font-display)] md:text-3xl">
                  ¿Preferís escribirnos por formulario?
                </h2>
                <p className="mt-2 text-sm text-white/80 md:text-base">
                  Completá tus datos y te respondemos en menos de 24 horas hábiles.
                </p>
              </div>
              <div className="w-full p-5 md:p-8">
                <FormContact />
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-[#8593A8] md:text-sm">
            Sin compromiso • Respuesta garantizada • Próximos cupos disponibles en 7 días
          </p>
        </div>
      </div>
    </section>
  );
}