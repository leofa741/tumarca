'use client';

import { Mail, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import FormContact from './FormContact';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';

export default function ContactSection() {
  return (
    <section className="relative bg-[#0B111B] px-6 py-20 md:py-28">
      {/* Luz de fondo ambiental sutil para dar profundidad */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1F4FFF]/5 blur-[120px]" />
      
      <VisitTracker pageName="contact" />

      <div className="mx-auto max-w-5xl">
        {/* Encabezado de la sección */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-[#E8EDF5] [font-family:var(--font-display)] md:text-5xl lg:text-6xl">
            Estamos listos para <span className="text-[#7C9BFF]">escucharte</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#A5B1C4]">
            ¿Tenés un proyecto en mente o querés potenciar tu marca con tecnología a medida? 
            Hablemos. Estamos aquí para acompañarte en cada paso.
          </p>
        </div>

        {/* Tarjetas de Información de Contacto */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Email */}
          <a
            href="mailto:hola@tumarca.ar"
            className="group relative flex flex-col items-center rounded-xl border border-[#243049] bg-[#121B2A] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#7C9BFF]/50 hover:shadow-lg hover:shadow-[#1F4FFF]/5"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#1F4FFF]/10 text-[#7C9BFF] transition-colors group-hover:bg-[#1F4FFF]/20">
              <Mail size={24} />
            </div>
            <h3 className="text-base font-semibold text-[#E8EDF5]">Envianos un mail</h3>
            <p className="mt-2 text-sm text-[#A5B1C4]">hola@tumarca.ar</p>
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

          {/* Disponibilidad (Estático, sin hover de elevación) */}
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

        {/* Contenedor del Formulario (Estilo Panel Premium) */}
        <div className="mt-16 rounded-2xl border border-[#243049] bg-[#121B2A] p-6 md:p-10">
          <div className="mb-8 flex items-start gap-4 border-b border-[#243049] pb-6">
            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1F4FFF]/10 text-[#7C9BFF] md:flex">
              <ArrowRight size={20} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#E8EDF5] [font-family:var(--font-display)]">
                Preferís escribirnos por formulario?
              </h3>
              <p className="mt-1 text-[#A5B1C4]">
                Completá tus datos y te respondemos en menos de 24 horas hábiles.
              </p>
            </div>
          </div>

          {/* Aquí se renderiza tu componente de formulario */}
          <div className="mt-2">
            <FormContact />
          </div>
        </div>

        {/* Nota final de confianza */}
        <p className="mt-8 text-center text-sm text-[#8593A8]">
          Sin compromiso • Respuesta garantizada • Próximos cupos de desarrollo disponibles en 7 días
        </p>
      </div>
    </section>
  );
}