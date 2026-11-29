'use client';

import { Mail, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import FormContact from './FormContact';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker'; // <-- Reintegrado

export default function ContactSection() {
  // Tracker para medir el engagement en la sección principal de contacto
  const { ref: contactSectionRef } = useSectionTracker({
    sectionId: 'contacto-principal',
    sectionName: 'Sección de Contacto',
    minReadTime: 3000,
  });

  return (
    // 1. 'overflow-x-hidden' y 'w-full' evitan que cualquier elemento hijo genere scroll horizontal
    // 2. 'px-4' en móvil da más espacio lateral que 'px-6' en pantallas pequeñas
    <section 
      ref={contactSectionRef} // <-- Ref del tracker aplicada aquí
      className="relative w-full overflow-x-hidden bg-[#0B111B] px-4 py-20 md:px-6 md:py-28"
    >
      
      {/* 3. Luz de fondo reducida en móvil: evita glitches de renderizado y scroll fantasma en iOS/Android */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1F4FFF]/5 blur-[80px] md:h-[600px] md:w-[600px] md:blur-[120px]" />
      
      <VisitTracker pageName="contact" />

      {/* Contenedor principal con ancho controlado */}
      <div className="mx-auto w-full max-w-5xl">
        
        {/* Encabezado de la sección */}
        <div className="mb-12 text-center md:mb-16">
          <h1 className="text-3xl font-bold tracking-tight text-[#E8EDF5] [font-family:var(--font-playfair)] md:text-5xl lg:text-6xl">
            Estamos listos para <span className="text-[#7C9BFF]">escucharte</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A5B1C4] md:text-lg">
            ¿Tenés un proyecto en mente o querés potenciar tu marca con tecnología a medida? 
            Hablemos. Estamos aquí para acompañarte en cada paso.
          </p>
        </div>

        {/* Tarjetas de Información de Contacto */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {/* Email */}
          <a
            href="mailto:hola@tumarca.ar"
            className="group relative flex flex-col items-center rounded-xl border border-[#243049] bg-[#121B2A] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#7C9BFF]/50 hover:shadow-lg hover:shadow-[#1F4FFF]/5"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#1F4FFF]/10 text-[#7C9BFF] transition-colors group-hover:bg-[#1F4FFF]/20">
              <Mail size={24} />
            </div>
            <h3 className="text-base font-semibold text-[#E8EDF5]">Envianos un mail</h3>
            <p className="mt-2 text-sm text-[#A5B1C4] break-all">hola@tumarca.ar</p>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/5491141461312"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col items-center rounded-xl border border-[#243049] bg-[#121B2A] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#7C9BFF]/50 hover:shadow-lg hover:shadow-[#1F4FFF]/5"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#1F4FFF]/10 text-[#7C9BFF] transition-colors group-hover:bg-[#1F4FFF]/20">
              <MessageSquare size={24} />
            </div>
            <h3 className="text-base font-semibold text-[#E8EDF5]">WhatsApp</h3>
            <p className="mt-2 text-sm text-[#A5B1C4]">+54 9 11 4146-1312</p>
          </a>

          {/* Disponibilidad */}
          <div className="group relative flex flex-col items-center rounded-xl border border-[#243049] bg-[#121B2A] p-6 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#3DD598]/10 text-[#3DD598]">
              <Clock size={24} />
            </div>
            <h3 className="text-base font-semibold text-[#E8EDF5]">Horario de atención</h3>
            <p className="mt-2 text-sm text-[#A5B1C4]">
              Lunes a Viernes<br />
              <span className="font-medium text-[#E8EDF5]">9:00 a 18:00 hs</span>
            </p>
          </div>
        </div>

        {/* Contenedor del Formulario */}
        <div className="mt-12 w-full overflow-hidden rounded-2xl border border-[#243049] bg-[#121B2A] p-5 md:mt-16 md:p-10">
          <div className="mb-6 flex items-start gap-4 border-b border-[#243049] pb-6 md:mb-8">
            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1F4FFF]/10 text-[#7C9BFF] md:flex">
              <ArrowRight size={20} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#E8EDF5] [font-family:var(--font-playfair)]">
                Preferís escribirnos por formulario?
              </h3>
              <p className="mt-1 text-sm text-[#A5B1C4] md:text-base">
                Completá tus datos y te respondemos en menos de 24 horas hábiles.
              </p>
            </div>
          </div>

          {/* Formulario */}
          <div className="mt-2 w-full">
            <FormContact />
          </div>
        </div>

        {/* Nota final de confianza */}
        <p className="mt-8 text-center text-xs text-[#8593A8] md:text-sm">
          Sin compromiso • Respuesta garantizada • Próximos cupos disponibles en 7 días
        </p>
      </div>
    </section>
  );
}