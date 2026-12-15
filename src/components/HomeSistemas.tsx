// components/HomeSistemas.tsx
// Cuerpo completo de la home. Usalo así en tu app/page.tsx:  <HomeSistemas />
import Link from 'next/link';
import { Playfair_Display, Inter } from 'next/font/google';
import {
  ArrowRight,
  Stethoscope,
  Building2,
  Truck,
  GraduationCap,
  Sparkles,
  Code2,
  Database,
  Server,
  Search,
  LifeBuoy,
} from 'lucide-react';

import { rubros } from '@/lib/rubros';
import { SITE, whatsappLink, isExternal } from '@/lib/site';
import ContactCTA from '@/components/ContactCTA';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-playfair' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const rubroIcons = { stethoscope: Stethoscope, building: Building2, truck: Truck } as const;

// Solo hechos. Cuando tengas resultados reales de clientes (con permiso), agregalos en "result".
const cases = [
  {
    icon: Stethoscope,
    title: 'Turnos y administración para consultorios kinesiológicos',
    text: 'Reserva de turnos online y gestión interna del consultorio.',
    result: '', // Ej: "Redujo X horas semanales de coordinación de turnos"
  },
  {
    icon: Truck,
    title: 'Sistema completo para una distribuidora mayorista de alimentos',
    text: 'E-commerce, presupuestos, pedidos, gestión de stock y auditoría de stock.',
    result: '',
  },
  {
    icon: Building2,
    title: 'Sistemas para inmobiliarias',
    text: 'Gestión de propiedades y consultas.',
    result: '',
  },
  {
    icon: GraduationCap,
    title: 'Plataforma de aprendizaje de desarrollo de software',
    text: 'Aula virtual con editores visuales de diagramas, IDE en el navegador y cuadernos de proyecto asistidos por IA.',
    result: '',
  },
];

const pillars = [
  { icon: Code2, title: 'Desarrollo a medida', text: 'Sistemas web que se adaptan a tu forma de trabajar, no al revés.' },
  { icon: Database, title: 'Bases de datos', text: 'Diseño y control de la información de tu negocio.' },
  { icon: Server, title: 'Servidores propios', text: 'Publico y administro el sistema en servidores privados (VPS).' },
  { icon: Search, title: 'SEO y GEO técnico', text: 'Tu sitio preparado para Google y para las respuestas de IA.' },
  { icon: Sparkles, title: 'IA integrada', text: 'Asistentes y automatizaciones con tus propios datos, con supervisión.' },
  { icon: LifeBuoy, title: 'Mantenimiento', text: 'Soporte y mejoras para que el sistema siga funcionando y creciendo.' },
];

const steps = [
  ['Conversación', 'Me contás cómo trabajás hoy y dónde se pierde tiempo.'],
  ['Alcance', 'Definimos una primera etapa clara y las prioridades.'],
  ['Desarrollo', 'Construyo por etapas y lo probamos con tu equipo.'],
  ['Puesta en marcha', 'Lo publico en el servidor y queda en funcionamiento.'],
  ['Soporte', 'Mantenimiento y nuevas funciones a medida que crecés.'],
];

const faqs = [
  {
    q: '¿Cuánto cuesta un sistema a medida?',
    a: 'Depende del alcance: cantidad de módulos, usuarios, integraciones y migración de datos. Por eso empiezo con una conversación para definir una primera etapa y darte un presupuesto concreto.',
  },
  {
    q: '¿Puedo empezar por una sola parte?',
    a: 'Sí. Lo habitual es arrancar por lo que más duele (por ejemplo, los turnos o los pedidos) y ampliar después, sin rehacer lo anterior.',
  },
  {
    q: '¿Dónde se aloja el sistema y quién lo mantiene?',
    a: 'En servidores privados que administro yo, con control de la base de datos y copias de seguridad. Así tenés un único responsable de que todo funcione.',
  },
  {
    q: '¿Qué pasa con los datos sensibles, como los de pacientes?',
    a: 'El sistema limita el acceso por roles y se aloja en un entorno controlado. Para las obligaciones legales específicas de tu actividad, conviene consultar también con un abogado.',
  },
  {
    q: '¿Trabajás también el SEO de mi sitio?',
    a: 'Sí, como parte técnica del desarrollo: estructura, velocidad, datos estructurados y contenido preparado para buscadores y asistentes de IA.',
  },
];

export default function HomeSistemas() {
  const heroHref = whatsappLink('Hola, quiero contarte qué necesito gestionar en mi negocio.');

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE.name,
    url: SITE.url,
    description: SITE.tagline,
    areaServed: 'AR',
  };

  return (
    <div
      className={`overflow-x-hidden bg-[#0B111B] text-[#E8EDF5] ${playfair.variable} ${inter.variable} [font-family:var(--font-inter)]`}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#1F4FFF]/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        {/* HERO */}
        <section className="py-24 text-center md:py-36">
          <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#243049] bg-[#121B2A] px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#7C9BFF]">
            Desarrollo de sistemas web a medida
          </p>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl [font-family:var(--font-playfair)]">
            Sistemas web a medida que <span className="text-[#7C9BFF]">ordenan tu operación</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#A5B1C4] md:text-lg">
            Turnos, pedidos, stock, presupuestos y administración interna. Los desarrollo, los publico en servidores
            propios y me ocupo de que funcionen.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={heroHref}
              {...(isExternal(heroHref) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1F4FFF] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#3B63FF]"
            >
              Contame qué necesitás gestionar <ArrowRight size={16} />
            </a>
            <a
              href="#casos"
              className="inline-flex items-center gap-2 rounded-lg border border-[#243049] bg-[#121B2A] px-6 py-3.5 text-sm font-semibold text-[#E8EDF5] transition-colors hover:border-[#7C9BFF]/50"
            >
              Ver sistemas desarrollados
            </a>
          </div>
        </section>

        {/* RUBROS */}
        <section className="pb-20 md:pb-28" aria-labelledby="rubros">
          <h2 id="rubros" className="mb-2 text-center text-2xl font-bold text-white md:text-4xl [font-family:var(--font-playfair)]">
            ¿Para qué tipo de negocio?
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-center text-[#A5B1C4]">
            Soluciones pensadas para la operación diaria de cada rubro.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {rubros.map((r) => {
              const Icon = rubroIcons[r.icon];
              return (
                <Link
                  key={r.slug}
                  href={`/sistemas/${r.slug}`}
                  className="group rounded-2xl border border-[#243049] bg-[#121B2A] p-6 transition-all hover:-translate-y-1 hover:border-[#7C9BFF]/50 hover:shadow-lg hover:shadow-[#1F4FFF]/10"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1F4FFF]/15 text-[#7C9BFF]">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">{r.name}</h3>
                  <p className="mb-5 text-sm leading-relaxed text-[#A5B1C4]">{r.subheadline}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-[#7C9BFF] transition-all group-hover:gap-2">
                    Ver solución <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* CASOS */}
        <section id="casos" className="scroll-mt-24 pb-20 md:pb-28" aria-labelledby="casos-title">
          <h2 id="casos-title" className="mb-2 text-center text-2xl font-bold text-white md:text-4xl [font-family:var(--font-playfair)]">
            Sistemas que ya desarrollé
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-center text-[#A5B1C4]">
            Proyectos reales, de punta a punta: desde el diseño hasta el servidor.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {cases.map((c) => (
              <article key={c.title} className="flex gap-4 rounded-2xl border border-[#243049] bg-[#121B2A] p-6">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#1F4FFF]/15 text-[#7C9BFF]">
                  <c.icon size={22} />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-white">{c.title}</h3>
                  <p className="text-sm leading-relaxed text-[#A5B1C4]">{c.text}</p>
                  {c.result && <p className="mt-3 text-sm font-medium text-emerald-400">{c.result}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PILARES */}
        <section className="pb-20 md:pb-28" aria-labelledby="pilares">
          <h2 id="pilares" className="mb-2 text-center text-2xl font-bold text-white md:text-4xl [font-family:var(--font-playfair)]">
            Del código al servidor, un solo responsable
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-center text-[#A5B1C4]">
            No tenés que coordinar a varios proveedores para que tu sistema funcione.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-xl border border-[#243049] bg-[#121B2A] p-5">
                <p.icon className="mb-3 text-[#7C9BFF]" size={22} />
                <h3 className="mb-1 font-semibold text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed text-[#A5B1C4]">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROCESO */}
        <section className="pb-20 md:pb-28" aria-labelledby="proceso">
          <h2 id="proceso" className="mb-10 text-center text-2xl font-bold text-white md:text-4xl [font-family:var(--font-playfair)]">
            Cómo trabajamos juntos
          </h2>
          <ol className="grid gap-4 md:grid-cols-5">
            {steps.map(([t, d], i) => (
              <li key={t} className="rounded-xl border border-[#243049] bg-[#121B2A] p-5">
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#243049] bg-[#0B111B] text-sm font-semibold text-[#7C9BFF]">
                  {i + 1}
                </span>
                <h3 className="mb-1 font-semibold text-white">{t}</h3>
                <p className="text-sm leading-relaxed text-[#A5B1C4]">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section className="pb-20 md:pb-28" aria-labelledby="faq">
          <h2 id="faq" className="mb-8 text-center text-2xl font-bold text-white md:text-4xl [font-family:var(--font-playfair)]">
            Preguntas frecuentes
          </h2>
          <div className="mx-auto max-w-3xl space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-[#243049] bg-[#121B2A] p-5 open:border-[#7C9BFF]/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">
                  {f.q}
                  <span className="text-[#7C9BFF] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-[#A5B1C4]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="pb-24 md:pb-32">
          <ContactCTA
            title="Contame qué necesitás gestionar"
            text="Una conversación corta alcanza para definir un primer alcance y ver si tiene sentido avanzar."
          />
        </section>
      </div>
    </div>
  );
}
