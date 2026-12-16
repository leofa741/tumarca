'use client';

import { useState } from 'react';
import { IBM_Plex_Sans } from 'next/font/google';
import { motion } from 'framer-motion';
import {
  KeyRound, Smartphone, Zap, Shield, BarChart2, CheckCircle2, XCircle,
  ArrowRight, Play, MessageCircle, ChevronDown
} from 'lucide-react';
import FormContactLanding from '@/app/(marketing)/components/FormContactLanding';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';

const display = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

// Animaciones sutiles y profesionales (sin rebotes exagerados)
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
};

const features = [
  {
    icon: KeyRound,
    title: "Acceso RFID Seguro",
    description: "Apertura instantánea con tarjetas o tags. Reutilizables, de bajo costo y sin depender de la batería del celular del huésped."
  },
  {
    icon: Smartphone,
    title: "Control Total desde la Web",
    description: "Gestioná accesos, abrí puertas de forma remota y visualizá el historial en tiempo real desde tu celular o PC."
  },
  {
    icon: Zap,
    title: "Funciona sin Luz ni Internet",
    description: "Hardware con memoria local. Si se corta el servicio, el sistema sigue leyendo las tarjetas autorizadas sin interrupciones."
  },
  {
    icon: BarChart2,
    title: "Auditoría de Accesos",
    description: "Registro exacto de quién entró y a qué hora. Exportá el historial para mantener el control de limpieza y seguridad."
  }
];

const faqs = [
  {
    question: "¿Qué pasa si se corta la luz o el internet?",
    answer: "El sistema sigue funcionando. Las credenciales RFID se almacenan en la memoria local del dispositivo, por lo que la apertura es inmediata incluso sin conexión."
  },
  {
    question: "¿Es difícil de instalar en una propiedad ya construida?",
    answer: "No. El hardware es modular y se adapta a la cerradura o picaporte existente sin necesidad de obras civiles ni cableado de red complejo."
  },
  {
    question: "¿Cómo manejo el acceso del personal de limpieza?",
    answer: "Desde el panel web podés asignar tarjetas específicas para el personal o realizar aperturas remotas, manteniendo un registro exacto de sus ingresos."
  },
  {
    question: "¿Qué pasa si un huésped pierde la tarjeta?",
    answer: "Podés desactivar esa tarjeta específica con un clic desde el panel. La puerta ya no responderá a ese tag, sin afectar al resto del sistema."
  }
];

const primaryButton = "inline-flex items-center justify-center gap-2 rounded-full bg-[#C6F24E] px-7 py-3.5 font-semibold text-[#070B12] transition-all hover:-translate-y-0.5 hover:bg-[#D3F775]";
const secondaryButton = "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-[#E8EDF5] transition-colors hover:border-white/40 hover:bg-white/5";
const heading = "text-3xl font-semibold tracking-tight text-white [font-family:var(--font-display)] md:text-5xl";

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8593A8]">
      <span className="text-[#C6F24E]">{n}</span>
      <span className="h-px w-10 bg-white/20" />
      {children}
    </div>
  );
}

export default function TurismoAccessControlPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // =========================================================================
  // TRACKERS DE SECCIÓN (Con sectionName ÚNICO para que el dashboard los separe)
  // =========================================================================
  const { ref: heroRef } = useSectionTracker({
    sectionId: 'heroTurismo',
    sectionName: 'Turismo - Hero',
    minReadTime: 4000, // Ajustado a 4s según tu dashboard
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: Turismo - Hero'); }
  });

  const { ref: featuresRef } = useSectionTracker({
    sectionId: 'caracteristicasTurismo',
    sectionName: 'Turismo - Características',
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: Turismo - Características'); }
  });

  const { ref: faqRef } = useSectionTracker({
    sectionId: 'faqTurismo',
    sectionName: 'Turismo - FAQ',
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: Turismo - FAQ'); }
  });

  const { ref: ctaRef } = useSectionTracker({
    sectionId: 'ctaTurismo',
    sectionName: 'Turismo - CTA',
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: Turismo - CTA'); }
  });

  return (
    <main className={`${display.variable} min-h-screen overflow-x-hidden bg-[#070B12] text-[#E8EDF5]`}>
      {/* VisitTracker como PRIMER elemento para capturar la entrada inmediatamente */}
      <VisitTracker pageName="sistema-control-acceso-turismo" />

      {/* HERO */}
      <section ref={heroRef} id="heroTurismo" className="relative px-6 pb-24 pt-24 md:pt-32">
        <div className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#1F4FFF]/20 blur-[140px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-8">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 rounded-full border border-[#C6F24E]/40 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-[#C6F24E]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6F24E]" />
              Automatización para Propiedades Turísticas
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-4xl font-semibold leading-[1.08] tracking-tight text-white [font-family:var(--font-display)] md:text-6xl">
              Automatizá el check-in y <span className="text-[#C6F24E]">eliminá las llaves físicas.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="max-w-lg text-lg leading-relaxed text-[#A5B1C4]">
              Control de acceso mediante RFID y panel web. Funciona sin internet, ideal para cabañas, hostels y hoteles que buscan escalar sin aumentar costos operativos.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <button type="button" onClick={() => scrollToSection('contacto')} className={primaryButton}>
                Solicitar demo <ArrowRight size={18} />
              </button>
              <button type="button" onClick={() => scrollToSection('caracteristicasTurismo')} className={secondaryButton}>
                <Play size={16} className="text-[#C6F24E]" /> Ver cómo funciona
              </button>
            </motion.div>
          </motion.div>

          {/* Formulario de conversión */}
          <motion.div
            id="formulario-demo"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative scroll-mt-24 rounded-3xl border border-white/10 bg-[#0E1522] p-6 shadow-2xl shadow-[#1F4FFF]/10 md:p-8"
          >
            <div className="mb-6 text-center">
              <h3 className="mb-2 text-xl font-semibold text-white [font-family:var(--font-display)]">Automatizá el check-in</h3>
              <p className="text-sm text-[#A5B1C4]">Dejanos tus datos y te contactaremos pronto</p>
            </div>
            <FormContactLanding />
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-[#8593A8]">
              <Shield size={14} /> Datos seguros • Respuesta en 24hs
            </p>
          </motion.div>
        </div>
      </section>

      {/* CARACTERÍSTICAS */}
      <section ref={featuresRef} id="caracteristicasTurismo" className="relative border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow n="01">Características</Eyebrow>
          <h2 className={`${heading} max-w-3xl`}>
            Tecnología diseñada para la <span className="text-[#C6F24E]">operación real</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-[#A5B1C4]">
            Cada función resuelve un problema concreto de seguridad, mantenimiento o experiencia del huésped.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="h-full rounded-3xl border border-white/10 bg-[#0E1522] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6F24E]/50">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1F4FFF]/15 text-[#7C9BFF]">
                      <feature.icon size={22} />
                    </div>
                    <span className="font-mono text-xs text-[#8593A8]">/0{i + 1}</span>
                  </div>
                  <h3 className="mb-3 mt-10 text-xl font-semibold leading-snug text-white [font-family:var(--font-display)]">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-[#A5B1C4]">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARACIÓN */}
      <section className="relative border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <Eyebrow n="02">Antes y después</Eyebrow>
          <h2 className={`${heading} max-w-3xl`}>
            De la gestión manual a la <span className="text-[#C6F24E]">automatización</span>
          </h2>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 p-8">
              <div className="mb-6 flex items-center gap-3 text-[#8593A8]">
                <XCircle size={22} />
                <h3 className="text-xl font-semibold [font-family:var(--font-display)]">Gestión Tradicional</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Check-in limitado a horarios de recepción.",
                  "Costos recurrentes por reemplazo de llaves.",
                  "Inseguridad por copias no autorizadas.",
                  "Sin registro de quién entra o sale."
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#A5B1C4]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8593A8]" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#E8EDF5] p-8 text-[#070B12]">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C6F24E]">
                  <CheckCircle2 size={18} />
                </span>
                <h3 className="text-xl font-semibold [font-family:var(--font-display)]">Con Nuestro Sistema</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Check-in autónomo 24/7 sin personal extra.",
                  "Cero costos por llaves: códigos revocables al instante.",
                  "Máxima seguridad con auditoría completa de movimientos.",
                  "Dashboard con métricas para optimizar la operación."
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-[#1F4FFF]" size={16} />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section ref={faqRef} id="faq" className="relative border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <Eyebrow n="03">Dudas comunes</Eyebrow>
          <h2 className={heading}>Preguntas frecuentes</h2>

          <div className="mt-12 border-t border-white/10">
            {faqs.map((faq, index) => {
              const open = openFAQ === index;
              return (
                <div key={faq.question} className="border-b border-white/10">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFAQ(open ? null : index)}
                    className="group flex w-full items-center justify-between gap-4 py-6 text-left"
                  >
                    <span className={`text-lg font-medium transition-colors group-hover:text-[#C6F24E] ${open ? 'text-[#C6F24E]' : 'text-white'}`}>
                      {faq.question}
                    </span>
                    <ChevronDown size={20} className={`shrink-0 text-[#8593A8] transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && <p className="pb-6 pr-8 leading-relaxed text-[#A5B1C4]">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section ref={ctaRef} id="contacto" className="relative px-6 pb-32 pt-8 md:pb-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-[#1F4FFF]/40 bg-[#1F4FFF]/10 px-6 py-16 text-center md:px-12">
          <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1F4FFF]/40 blur-[90px]" />
          <div className="relative">
            <h2 className={heading}>¿Listo para modernizar tu propiedad?</h2>
            <p className="mx-auto mb-8 mt-5 max-w-2xl text-lg text-[#A5B1C4]">
              Agenda una demo de 15 minutos. Te mostramos el sistema en acción.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button type="button" onClick={() => scrollToSection('formulario-demo')} className={primaryButton}>
                Agendar demo gratuita <ArrowRight size={18} />
              </button>
              <a href="https://wa.me/5491141461312" target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                <MessageCircle size={18} className="text-[#C6F24E]" /> Consultar por WhatsApp
              </a>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-[#8593A8]">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-[#C6F24E]" size={16} /> Sin compromiso
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-[#C6F24E]" size={16} /> Propuesta en 24hs
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA flotante mobile */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="fixed bottom-6 left-0 right-0 z-40 px-6 md:hidden"
      >
        <button type="button" onClick={() => scrollToSection('contacto')} className={`${primaryButton} w-full shadow-lg shadow-black/40`}>
          Solicitar demo
        </button>
      </motion.div>
    </main>
  );
}