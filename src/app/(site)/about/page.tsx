'use client';

import Image from 'next/image';
import { Playfair_Display, Inter } from 'next/font/google';
import { Code2, Target, Layers, ShieldCheck, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import React from 'react'; // <-- Importamos React para la aserción de tipos

import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import SchemaMarkup from '@/components/SchemaMarkup';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

// Animaciones sutiles y profesionales
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

export default function AboutPage() {
  // Trackers de analítica para secciones clave
  const { ref: heroRef } = useSectionTracker({
    sectionId: 'hero-about',
    sectionName: 'Hero About',
    minReadTime: 3000,
  });

  const { ref: metodologiaRef } = useSectionTracker({
    sectionId: 'metodologia-about',
    sectionName: 'Metodologia About',
    minReadTime: 3000,
  });

  const { ref: ctaRef } = useSectionTracker({
    sectionId: 'cta-about',
    sectionName: 'CTA About',
    minReadTime: 3000,
  });

  const stats = [
    { value: "+15", label: "Años de experiencia" },
    { value: "100%", label: "Código y datos de tu propiedad" },
    { value: "360°", label: "Ciclo completo de desarrollo" },
  ];

  return (
    <>
      <SchemaMarkup type="about" />
      <main className={`min-h-screen bg-[#0B111B] text-[#E8EDF5] overflow-x-hidden ${playfair.variable} ${inter.variable} [font-family:var(--font-inter)]`}>
        
        {/* Fondo limpio: luz ambiental superior sutil */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#1F4FFF]/5 rounded-full blur-[120px]" />
        </div>

        <section className="relative mx-auto max-w-6xl px-6 py-20 md:py-32">
          <VisitTracker pageName="about" />

          {/* HERO: Enfoque en desarrollo de software en general */}
          <motion.div
            // ✅ SOLUCIÓN: Aserción de tipo para coincidir con HTMLDivElement
            ref={heroRef as React.RefObject<HTMLDivElement>}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="space-y-8">
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 rounded-full border border-[#243049] bg-[#121B2A] px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-[#7C9BFF]">
                Ingeniería de software a medida desde 2010
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-4xl font-bold leading-[1.1] tracking-tight text-white [font-family:var(--font-playfair)] md:text-5xl lg:text-6xl">
                Transformamos la complejidad de tu negocio en <span className="text-[#7C9BFF]">software robusto y escalable.</span>
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg leading-relaxed text-[#A5B1C4] max-w-lg">
                Desarrollamos sistemas que se adaptan a tu forma de trabajar, no al revés. Eliminamos las limitaciones del software genérico para potenciar tu crecimiento con tecnología propia.
              </motion.p>

              <motion.ul variants={staggerContainer} className="space-y-3 text-[#A5B1C4]">
                {[
                  'Digitalización y automatización de procesos operativos y administrativos.',
                  'Integración de sistemas, APIs y bases de datos para un flujo de información unificado.',
                  'Arquitecturas seguras, de alto rendimiento y propiedad intelectual de tu empresa.'
                ].map((item, i) => (
                  <motion.li key={i} variants={fadeInUp} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#3DD598]" size={18} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-2">
                <a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#1F4FFF] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#3B63FF]">
                  Evaluar mi proyecto <ArrowRight size={18} />
                </a>
                <a href="#metodologia" className="inline-flex items-center gap-2 rounded-lg border border-[#243049] px-6 py-3.5 font-semibold text-[#E8EDF5] transition-colors hover:bg-[#121B2A]">
                  Ver metodología
                </a>
              </motion.div>
            </div>

            {/* Imagen conceptual de desarrollo/arquitectura */}
            <motion.div variants={fadeInUp} className="relative">
              <figure className="relative overflow-hidden rounded-2xl border border-[#243049] bg-[#121B2A] shadow-2xl">
                <Image
                  src="/tu5.png"
                  alt="Arquitectura de desarrollo de software a medida"
                  width={600}
                  height={500}
                  className="w-full h-auto object-cover opacity-90"
                  priority
                />
              </figure>
            </motion.div>
          </motion.div>

          {/* SECCIÓN HUMANA: Autoridad como socio tecnológico */}
          <motion.div
            className="mb-24 max-w-3xl mx-auto rounded-2xl border border-[#243049] bg-[#121B2A] p-8 md:p-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <h2 className="text-2xl font-bold text-white [font-family:var(--font-playfair)] md:text-3xl mb-4">
              Tu departamento de IT externo
            </h2>
            <p className="text-[#A5B1C4] leading-relaxed">
              Soy <strong className="text-[#E8EDF5]">Leonardo Arena</strong>. Hace más de 15 años ayudo a empresas a dejar atrás las planillas y los sistemas obsoletos. Mi enfoque no es vender un producto enlatado, sino entender tu regla de negocio y construir la herramienta tecnológica exacta que necesitas para ganar eficiencia, control y seguridad.
            </p>
          </motion.div>

          {/* METODOLOGÍA: Enfoque en el proceso de desarrollo */}
          <motion.div
            // ✅ SOLUCIÓN: Aserción de tipo para coincidir con HTMLDivElement
            ref={metodologiaRef as React.RefObject<HTMLDivElement>}
            id="metodologia"
            className="mb-24"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white [font-family:var(--font-playfair)] md:text-4xl">
                Cómo construimos <span className="text-[#7C9BFF]">soluciones que perduran</span>
              </h2>
              <p className="mt-3 text-[#A5B1C4] max-w-2xl mx-auto">
                Un buen sistema no es solo código. Es el resultado de un proceso ordenado, transparente y orientado a resultados.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { 
                  icon: Target, 
                  title: "1. Relevamiento y Diseño", 
                  desc: "Analizamos tus procesos actuales, identificamos cuellos de botella y diseñamos una arquitectura a medida antes de escribir una sola línea de código." 
                },
                { 
                  icon: Code2, 
                  title: "2. Desarrollo Ágil", 
                  desc: "Construimos el sistema por etapas funcionales. Validás el progreso constantemente, asegurando que el resultado final sea exactamente lo que necesitás." 
                },
                { 
                  icon: ShieldCheck, 
                  title: "3. Escalabilidad y Soporte", 
                  desc: "Entregamos un sistema documentado, con tu base de datos bajo tu control, y un plan de mantenimiento para que la tecnología crezca con tu empresa." 
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="group rounded-xl border border-[#243049] bg-[#121B2A] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C9BFF]/50"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#1F4FFF]/10 text-[#7C9BFF]">
                    <item.icon size={20} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-[#E8EDF5]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#A5B1C4]">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* STATS: Minimalista y universal */}
          <motion.div
            className="mb-24 grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-[#243049] py-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl font-bold text-[#7C9BFF] [font-family:var(--font-playfair)]">{stat.value}</div>
                <div className="mt-1 text-sm font-medium text-[#A5B1C4] uppercase tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA FINAL: Enfocado en iniciar el desarrollo */}
          <motion.div
            // ✅ SOLUCIÓN: Aserción de tipo para coincidir con HTMLDivElement
            ref={ctaRef as React.RefObject<HTMLDivElement>}
            className="rounded-2xl border border-[#243049] bg-[#121B2A] p-8 md:p-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Layers className="mx-auto mb-6 text-[#7C9BFF]" size={40} />
            <h2 className="text-3xl font-bold text-white [font-family:var(--font-playfair)] md:text-4xl mb-4">
              ¿Tenés un proceso que necesita digitalizarse?
            </h2>
            <p className="text-[#A5B1C4] max-w-2xl mx-auto mb-8 text-lg">
              No importa el rubro. Si tenés una operación que depende de esfuerzo manual, podemos construir el sistema que la automatice, la asegure y la haga escalable.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#1F4FFF] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#3B63FF]">
                Agendar una consultoría técnica <ArrowRight size={18} />
              </a>
              <span className="flex items-center gap-2 text-sm text-[#8593A8]">
                <span className="h-2 w-2 rounded-full bg-[#3DD598]" />
                Respuesta garantizada en 24 hs
              </span>
            </div>
          </motion.div>

        </section>

        {/* Floating CTA Mobile */}
        <motion.div
          className="fixed bottom-6 left-0 right-0 px-6 z-40 md:hidden"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <a href="/contact" className="block w-full rounded-lg bg-[#1F4FFF] py-4 text-center font-semibold text-white shadow-lg shadow-[#1F4FFF]/20">
            Evaluar mi proyecto
          </a>
        </motion.div>
      </main>
    </>
  );
}