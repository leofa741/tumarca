'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  KeyRound, Smartphone, Zap, Shield, BarChart2, CheckCircle2, XCircle,
  ArrowRight, Play, MessageCircle, ChevronDown, Award
} from 'lucide-react';
import FormContactLanding from '@/app/(marketing)/components/FormContactLanding';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';

// Animaciones sutiles y profesionales (sin rebotes exagerados)
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
};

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
  
  const { ref: comparisonRef } = useSectionTracker({ 
    sectionId: 'comparacionTurismo', 
    sectionName: 'Turismo - Comparación', 
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: Turismo - Comparación'); }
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

  const features = [
    {
      icon: <KeyRound className="w-6 h-6" />,
      title: "Acceso RFID Seguro",
      description: "Apertura instantánea con tarjetas o tags. Reutilizables, de bajo costo y sin depender de la batería del celular del huésped."
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Control Total desde la Web",
      description: "Gestioná accesos, abrí puertas de forma remota y visualizá el historial en tiempo real desde tu celular o PC."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Funciona sin Luz ni Internet",
      description: "Hardware con memoria local. Si se corta el servicio, el sistema sigue leyendo las tarjetas autorizadas sin interrupciones."
    },
    {
      icon: <BarChart2 className="w-6 h-6" />,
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

  return (
    <main className="min-h-screen bg-[#0B111B] text-[#E8EDF5] overflow-x-hidden">
      {/* VisitTracker como PRIMER elemento para capturar la entrada inmediatamente */}
      <VisitTracker pageName="sistema-control-acceso-turismo" />

      {/* Luz ambiental sutil superior (consistente con el resto del sitio) */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#1F4FFF]/5 rounded-full blur-[120px]" />
      </div>

      {/* HERO: Directo al valor de negocio */}
      <section ref={heroRef} id="heroTurismo" className="relative mx-auto max-w-6xl px-6 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-8">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 rounded-full border border-[#243049] bg-[#121B2A] px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-[#7C9BFF]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3DD598] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3DD598]"></span>
              </span>
              Automatización para Propiedades Turísticas
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-4xl font-bold leading-[1.1] tracking-tight text-white [font-family:var(--font-playfair)] md:text-5xl lg:text-6xl">
              Automatizá el check-in y <span className="text-[#7C9BFF]">eliminá las llaves físicas.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg leading-relaxed text-[#A5B1C4] max-w-lg">
              Control de acceso mediante RFID y panel web. Funciona sin internet, ideal para cabañas, hostels y hoteles que buscan escalar sin aumentar costos operativos.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection('contacto')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1F4FFF] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#3B63FF]"
              >
                Solicitar demo <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollToSection('caracteristicasTurismo')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#243049] px-6 py-3.5 font-semibold text-[#E8EDF5] transition-colors hover:bg-[#121B2A]"
              >
                <Play size={18} className="text-[#7C9BFF]" /> Ver cómo funciona
              </button>
            </motion.div>
          </motion.div>

          {/* Formulario de conversión limpio */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative rounded-2xl border border-[#243049] bg-[#121B2A] p-6 md:p-8 shadow-2xl"
          >
            <div className="mb-6 text-center">
              <h3 className="text-xl font-bold text-[#E8EDF5] mb-2">Calculá tu ahorro operativo</h3>
              <p className="text-sm text-[#A5B1C4]">Dejanos tus datos y te enviamos una estimación de ROI sin compromiso.</p>
            </div>
            <FormContactLanding />
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-[#8593A8]">
              <Shield size={14} /> Datos seguros • Respuesta en 24hs
            </p>
          </motion.div>
        </div>
      </section>

      {/* CARACTERÍSTICAS: Grid limpio y sin ruido */}
      <section ref={featuresRef} id="caracteristicasTurismo" className="relative border-y border-[#243049] bg-[#121B2A] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white [font-family:var(--font-playfair)] md:text-4xl">
              Tecnología diseñada para la <span className="text-[#7C9BFF]">operación real</span>
            </h2>
            <p className="mt-3 text-[#A5B1C4] max-w-2xl mx-auto">
              Cada función resuelve un problema concreto de seguridad, mantenimiento o experiencia del huésped.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-xl border border-[#243049] bg-[#0B111B] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C9BFF]/50"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#1F4FFF]/10 text-[#7C9BFF]">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[#E8EDF5]">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-[#A5B1C4]">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARACIÓN: Antes vs Después (Sin colores chillones) */}
      <section ref={comparisonRef} className="relative mx-auto max-w-5xl px-6 py-20">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white [font-family:var(--font-playfair)] md:text-4xl">
            De la gestión manual a la <span className="text-[#7C9BFF]">automatización</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#243049] bg-[#121B2A] p-8">
            <div className="mb-6 flex items-center gap-3 text-[#8593A8]">
              <XCircle size={24} />
              <h3 className="text-xl font-bold">Gestión Tradicional</h3>
            </div>
            <ul className="space-y-4">
              {[
                "Check-in limitado a horarios de recepción.",
                "Costos recurrentes por reemplazo de llaves.",
                "Inseguridad por copias no autorizadas.",
                "Sin registro de quién entra o sale."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[#A5B1C4]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8593A8]" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#3DD598]/30 bg-[#3DD598]/5 p-8">
            <div className="mb-6 flex items-center gap-3 text-[#3DD598]">
              <CheckCircle2 size={24} />
              <h3 className="text-xl font-bold text-[#E8EDF5]">Con Nuestro Sistema</h3>
            </div>
            <ul className="space-y-4">
              {[
                "Check-in autónomo 24/7 sin personal extra.",
                "Cero costos por llaves: códigos revocables al instante.",
                "Máxima seguridad con auditoría completa de movimientos.",
                "Dashboard con métricas para optimizar la operación."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[#E8EDF5]">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#3DD598]" size={16} />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ: Acordeón limpio y funcional */}
      <section ref={faqRef} id="faq" className="relative border-y border-[#243049] bg-[#121B2A] px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white [font-family:var(--font-playfair)] md:text-4xl">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="overflow-hidden rounded-xl border border-[#243049] bg-[#0B111B]">
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#121B2A]"
                >
                  <span className="font-semibold text-[#E8EDF5] pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`shrink-0 text-[#7C9BFF] transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}
                    size={20}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-5 text-[#A5B1C4] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL: Sobrio y directo */}
      <section ref={ctaRef} id="contacto" className="relative mx-auto max-w-4xl px-6 py-20">
        <div className="rounded-2xl border border-[#243049] bg-[#121B2A] p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-white [font-family:var(--font-playfair)] md:text-4xl mb-4">
            ¿Listo para modernizar tu propiedad?
          </h2>
          <p className="text-[#A5B1C4] max-w-2xl mx-auto mb-8 text-lg">
            Agenda una demo de 15 minutos. Te mostramos el sistema en acción y calculamos tu ahorro estimado.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1F4FFF] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#3B63FF]"
            >
              Agendar demo gratuita <ArrowRight size={18} />
            </button>
            <a
              href="https://wa.me/5491141461312"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#243049] px-8 py-4 font-semibold text-[#E8EDF5] transition-colors hover:bg-[#0B111B]"
            >
              <MessageCircle size={18} className="text-[#3DD598]" /> Consultar por WhatsApp
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-[#8593A8]">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="text-[#3DD598]" size={16} /> Sin compromiso
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="text-[#3DD598]" size={16} /> Propuesta en 24hs
            </span>
          </div>
        </div>
      </section>

      {/* Floating CTA Mobile */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="fixed bottom-6 left-0 right-0 px-6 z-40 md:hidden"
      >
        <button
          onClick={() => scrollToSection('contacto')}
          className="block w-full rounded-lg bg-[#1F4FFF] py-4 text-center font-semibold text-white shadow-lg shadow-[#1F4FFF]/20"
        >
          Solicitar demo
        </button>
      </motion.div>
    </main>
  );
}