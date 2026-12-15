'use client';

import { IBM_Plex_Sans, Inter } from 'next/font/google';
import { ArrowRight, MessageCircle, FileText, ClipboardList, Package, Wallet, Building2, Users, BarChart3, Check, ChevronDown, ShieldCheck, Zap, Layers, Play } from 'lucide-react';
import SchemaMarkup from '../SchemaMarkup';

import { trackClick } from '@/lib/trackClick';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';



const display = IBM_Plex_Sans({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

const WA = (msg: string) => `https://wa.me/5491141461312?text=${encodeURIComponent(msg)}`;


// Componente de partículas SSR-safe
function ParticleBackground({ count = 20 }: { count?: number }) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; duration: number; delay: number }>>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setParticles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 5
      }))
    );
  }, [count]);

  if (!isClient) return null;

  return (
    <>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
          style={{ 
            left: `${p.x}%`, 
            top: `${p.y}%`,
            willChange: "transform, opacity"
          }}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            y: [0, -100, -200],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
        />
      ))}
    </>
  );
}

// ---------- CONTENIDO ----------
const problems = [
    'Presupuestos en Excel que cada uno copia y modifica a su manera.',
    'Pedidos que se pierden entre chats de WhatsApp y correos electrónicos.',
    'Stock que "no cierra" y nadie sabe con certeza quién movió qué.',
    'Pagos anotados en cuadernos o planillas que no se cruzan con el banco.',
];

const cases = [
    {
        name: 'E-commerce con sistema de gestión unificado',
        problem: 'La tienda vendía online, pero la operación interna seguía siendo manual y fragmentada.',
        built: 'Un panel de control centralizado que unifica la tienda con la operación diaria.',
        features: ['Presupuestos que se convierten en pedidos con un clic', 'Control de stock con bitácora de auditoría', 'Seguimiento de estados de pago en tiempo real'],
        icon: Package,
    },
    {
        name: 'Plataforma de gestión para inmobiliarias',
        problem: 'Propiedades, consultas y seguimiento de clientes repartidos en múltiples herramientas.',
        built: 'Un sistema propio para gestionar la cartera y la relación con cada cliente de forma profesional.',
        features: ['Cartera de propiedades centralizada', 'Registro de consultas y seguimiento por cliente', 'Panel de gestión y métricas para el equipo'],
        icon: Building2,
    },
];

const modules = [
    { t: 'Presupuestos', d: 'Creación rápida, envío profesional y conversión directa a pedido.', i: FileText },
    { t: 'Pedidos', d: 'Trazabilidad completa: estado, responsable e historial de cambios.', i: ClipboardList },
    { t: 'Stock', d: 'Existencias en tiempo real con bitácora de cada movimiento.', i: Package },
    { t: 'Finanzas', d: 'Cobros, saldos pendientes y cuentas corrientes por cliente.', i: Wallet },
    { t: 'CRM Básico', d: 'Registro de quién consultó, qué se le ofreció y cuándo seguir.', i: Users },
    { t: 'Reportes', d: 'Métricas de ventas, stock y cobranzas sin armar planillas a mano.', i: BarChart3 },
];

const steps = [
    { t: 'Relevamiento', d: 'Analizamos tu flujo de trabajo actual. Sin costo y sin compromiso.' },
    { t: 'Prototipado', d: 'Validás las pantallas y la lógica antes de que se escriba una línea de código.' },
    { t: 'Desarrollo Ágil', d: 'Entregas por etapas para que empieces a obtener valor desde el primer mes.' },
    { t: 'Soporte Continuo', d: 'Mantenimiento, backups y evolución del sistema según tu crecimiento.' },
];

const faqs = [
    { q: '¿El sistema y los datos son de mi propiedad?', a: 'Absolutamente sí. Se construye para tu negocio y la base de datos es 100% tuya.' },
    { q: '¿Cuánto tiempo toma el desarrollo?', a: 'Depende del alcance. Gracias a nuestro enfoque por etapas, una primera versión usable suele estar lista en semanas, no en meses.' },
    { q: '¿Se puede integrar con mi web o tienda actual?', a: 'Sí. Diseñamos APIs y conexiones para que el nuevo sistema hable con las herramientas que ya utilizás.' },
    { q: '¿Cuánto cuesta?', a: 'Cada proyecto es único. Tras una breve reunión de relevamiento, te enviamos una propuesta detallada y cerrada, sin costos ocultos.' },
];

const ledger = [
    ['10:42', 'Ingreso', 'Remera lisa M × 40', '+40'],
    ['11:15', 'Pedido #0182', 'Remera lisa M × 6', '−6'],
    ['11:15', 'Pedido #0182', 'Gorra negra × 2', '−2'],
    ['12:03', 'Ajuste', 'Gorra negra (inventario)', '−1'],
    ['13:20', 'Pedido #0183', 'Remera lisa M × 10', '−10'],
];

export default function HomeContent() {
    // =========================================================================
    // TRACKERS DE SECCIÓN AVANZADOS (Con onEngagement para asegurar el registro)
    // =========================================================================
    const { ref: refHero } = useSectionTracker({ 
        sectionId: 'home', 
        sectionName: 'Inicio - Hero',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Inicio - Hero'); }
    });
  
    const { ref: refSoluciones } = useSectionTracker({ 
        sectionId: 'soluciones', 
        sectionName: 'Inicio - Soluciones',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Inicio - Soluciones'); }
    });
 
    const { ref: refCasos } = useSectionTracker({ 
        sectionId: 'casos', 
        sectionName: 'Inicio - Casos',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Inicio - Casos'); }
    });
    const { ref: refModulos } = useSectionTracker({ 
        sectionId: 'modulos', 
        sectionName: 'Inicio - Módulos',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Inicio - Módulos'); }
    });
    const { ref: refProceso } = useSectionTracker({ 
        sectionId: 'proceso', 
        sectionName: 'Inicio - Proceso',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Inicio - Proceso'); }
    });
  
    const { ref: refCta } = useSectionTracker({ 
        sectionId: 'cta', 
        sectionName: 'Inicio - CTA',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Inicio - CTA'); }
    });

    return (
        <>
            <SchemaMarkup type="home" />
            
            {/* refHero en el main para capturar el inicio inmediatamente */}
            <main ref={refHero} className={`${display.variable} ${body.variable} min-h-screen overflow-x-hidden bg-[#0B111B] text-[#E8EDF5] [font-family:var(--font-body)]`}>
            
                {/* ================================================================= */}
                {/* HERO CON VIDEO DE FONDO */}
                {/* ================================================================= */}
                <section className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden border-b border-[#243049]">
                    <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover opacity-40">
                        <source src="/video/videoblocks-29331_cg_byhgow2kp_720__D.mp4" type="video/mp4" />
                        <div className="absolute inset-0 bg-[#0B111B]" />
                    </video>

                    <div className="absolute inset-0 bg-gradient-to-b from-[#0B111B]/70 via-[#0B111B]/80 to-[#0B111B]" />
                    
                    <div className="relative z-10 mx-auto max-w-5xl px-6 text-center pt-20">
                        <br/>
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#243049] bg-[#121B2A]/80 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-[#7C9BFF] backdrop-blur-sm mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3DD598] opacity-75"></span>
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3DD598]"></span>
                            </span>
                            Desarrollo de Software & Soluciones Digitales
                        </div>
    
                          {/* VisitTracker marca la entrada del visitante a la página apenas se monta */}
                    <VisitTracker pageName="Home" />

                        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white [font-family:var(--font-display)] md:text-6xl lg:text-7xl">
                            Tecnología a medida que{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8EDF5] to-[#8593A8]">
                                impulsa el crecimiento
                            </span>{' '}
                            de tu empresa.
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#A5B1C4] md:text-xl">
                            Diseñamos y desarrollamos plataformas web, sistemas de gestión y soluciones digitales que centralizan tu operación. Sin atajos, con total control de tus datos.
                        </p>

                        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <a 
                                href={WA('Hola, me gustaría conocer más sobre sus servicios de desarrollo a medida.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackClick('whatsapp_click', 'hero_video', 'Contactar por WhatsApp')}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1F4FFF] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#1F4FFF]/20 transition-all hover:bg-[#3B63FF] hover:shadow-[#1F4FFF]/40"
                            >
                                <MessageCircle size={18} /> Hablemos de tu proyecto
                            </a>
                            <a 
                                href="#soluciones"
                                className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#E8EDF5]/20 bg-white/5 px-8 py-4 text-base font-semibold text-[#E8EDF5] transition-all hover:bg-white/10"
                            >
                                Ver cómo funciona <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                            </a>
                        </div>
                        <br />
                    </div>

                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-[#8593A8]">
                        <ChevronDown size={24} />
                    </div>
                </section>

                {/* SECCIÓN: NUESTRO ENFOQUE */}
                <section  className="border-b border-[#243049] bg-[#121B2A] px-6 py-16">
                    <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
                        {[
                            { icon: ShieldCheck, title: 'Control Total', desc: 'Tus datos no dependen de terceros ni de suscripciones mensuales a software genérico.' },
                            { icon: Zap, title: 'Eficiencia Operativa', desc: 'Automatizamos las tareas repetitivas para que tu equipo se enfoque en vender y crecer.' },
                            { icon: Layers, title: 'Escalabilidad', desc: 'Arquitectura modular: empezás con lo esencial y sumás funcionalidades a medida que crecés.' }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center text-center md:items-start md:text-left">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1F4FFF]/10 text-[#7C9BFF]">
                                    <item.icon size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-white [font-family:var(--font-display)]">{item.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#A5B1C4]">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* DEMO / PRUEBA DE VALOR */}
                <section id="soluciones" ref={refSoluciones} className="mx-auto max-w-5xl px-6 py-20">
                    <div className="mb-10 text-center md:text-left">
                        <h2 className="text-3xl font-bold tracking-tight [font-family:var(--font-display)] md:text-4xl">Así se ve el orden en tu operación</h2>
                        <p className="mt-3 text-[#A5B1C4]">Un ejemplo real de cómo un sistema a medida elimina la incertidumbre de los movimientos de stock.</p>
                    </div>
                    
                    <figure aria-label="Ejemplo de bitácora de stock" className="rounded-2xl border border-[#243049] bg-[#121B2A] p-6 shadow-2xl shadow-black/40 md:p-8">
                        <figcaption className="mb-6 flex items-baseline justify-between border-b border-[#1D2740] pb-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F4FFF]/20 text-[#7C9BFF]">
                                    <Package size={18} />
                                </div>
                                <span className="font-semibold text-white">Bitácora de auditoría</span>
                            </div>
                            <span className="text-xs font-medium uppercase tracking-wider text-[#8593A8]">Vista del sistema</span>
                        </figcaption>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <tbody>
                                    {ledger.map(([when, kind, item, qty], idx) => (
                                        <tr key={idx} className="border-t border-[#1D2740] transition-colors hover:bg-[#1F4FFF]/5">
                                            <td className="py-3 pr-4 text-[#8593A8] font-mono text-xs">{when}</td>
                                            <td className="py-3 pr-4 font-medium text-[#E8EDF5]">{kind}</td>
                                            <td className="hidden py-3 pr-4 text-[#A5B1C4] sm:table-cell">{item}</td>
                                            <td className={`py-3 text-right font-bold tabular-nums ${qty.startsWith('+') ? 'text-[#3DD598]' : 'text-[#E8EDF5]'}`}>
                                                {qty}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-4 flex items-center gap-2 border-t border-[#1D2740] pt-4 text-sm text-[#A5B1C4]">
                            <Check size={16} className="text-[#3DD598]" />
                            Trazabilidad completa: cada movimiento queda registrado con fecha, motivo y responsable.
                        </p>
                    </figure>
                </section>

                {/* PROBLEMAS QUE RESOLVEMOS */}
                <section  className="border-y border-[#243049] bg-[#121B2A] px-6 py-20">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="max-w-2xl text-3xl font-bold tracking-tight [font-family:var(--font-display)] md:text-4xl">¿Tu operación se siente así?</h2>
                        <ul className="mt-8 grid gap-4 md:grid-cols-2">
                            {problems.map((p, i) => (
                                <li key={p} className="group rounded-xl border border-transparent bg-[#0B111B] p-6 text-[#CBD5E3] transition-all hover:border-[#243049] hover:bg-[#121B2A]">
                                    <div className="flex gap-4">
                                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1F4FFF]/20 text-xs font-bold text-[#7C9BFF]">
                                            {i + 1}
                                        </span>
                                        <span className="leading-relaxed">{p}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-8 max-w-2xl text-lg text-[#A5B1C4]">Un sistema propio centraliza la información y elimina la dependencia de la memoria o las buenas intenciones de cada persona.</p>
                    </div>
                </section>

                {/* CASOS DE ÉXITO */}
                <section id="casos" ref={refCasos} className="mx-auto max-w-6xl px-6 py-20">
                    <h2 className="max-w-2xl text-3xl font-bold tracking-tight [font-family:var(--font-display)] md:text-4xl">Proyectos que ya están generando impacto</h2>
                    <div className="mt-10 grid gap-8 lg:grid-cols-2">
                        {cases.map((c) => (
                            <article key={c.name} className="group flex flex-col rounded-2xl border border-[#243049] bg-[#121B2A] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C9BFF]/50 hover:shadow-xl hover:shadow-[#1F4FFF]/5">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1F4FFF]/10 text-[#7C9BFF] transition-colors group-hover:bg-[#1F4FFF]/20">
                                    <c.icon size={24} aria-hidden />
                                </div>
                                <h3 className="mt-5 text-2xl font-bold [font-family:var(--font-display)]">{c.name}</h3>
                                <p className="mt-3 text-[#A5B1C4]"><strong className="text-[#E8EDF5]">El desafío:</strong> {c.problem}</p>
                                <p className="mt-2 text-[#A5B1C4]"><strong className="text-[#E8EDF5]">Nuestra solución:</strong> {c.built}</p>
                                <ul className="mt-6 space-y-3">
                                    {c.features.map((f) => (
                                        <li key={f} className="flex gap-3 text-sm text-[#CBD5E3]">
                                            <Check size={18} className="mt-0.5 shrink-0 text-[#3DD598]" aria-hidden />{f}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </section>

                {/* MÓDULOS DEL SISTEMA */}
                <section id="modulos" ref={refModulos} className="bg-[#131D33] px-6 py-20 text-white">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="max-w-2xl text-3xl font-bold tracking-tight [font-family:var(--font-display)] md:text-4xl">Arquitectura modular</h2>
                        <p className="mt-4 max-w-2xl text-[#B8C3D4]">No pagás por funcionalidades que no usás. Empezamos con el núcleo y escalamos según tu necesidad.</p>
                        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {modules.map((m) => (
                                <div key={m.t} className="group flex gap-4 rounded-xl border border-transparent bg-[#0B111B]/40 p-6 transition-all hover:border-[#243049] hover:bg-[#0B111B]">
                                    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1F4FFF]/10 text-[#7C9BFF] transition-colors group-hover:bg-[#1F4FFF]/20">
                                        <m.i size={20} aria-hidden />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white">{m.t}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-[#B8C3D4]">{m.d}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PROCESO DE TRABAJO */}
                <section id="proceso" ref={refProceso} className="mx-auto max-w-6xl px-6 py-20">
                    <h2 className="max-w-2xl text-3xl font-bold tracking-tight [font-family:var(--font-display)] md:text-4xl">Metodología de trabajo</h2>
                    <ol className="mt-10 grid gap-8 md:grid-cols-4">
                        {steps.map((s, i) => (
                            <li key={s.t} className="relative border-t-2 border-[#1F4FFF] pt-6">
                                <span className="absolute -top-3.5 left-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#0B111B] border-2 border-[#1F4FFF] text-xs font-bold text-[#7C9BFF]">
                                    {i + 1}
                                </span>
                                <h3 className="text-lg font-bold [font-family:var(--font-display)]">{s.t}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#A5B1C4]">{s.d}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* PREGUNTAS FRECUENTES */}
                <section  className="border-t border-[#243049] bg-[#121B2A] px-6 py-20">
                    <div className="mx-auto max-w-3xl">
                        <h2 className="text-3xl font-bold tracking-tight [font-family:var(--font-display)] md:text-4xl">Preguntas frecuentes</h2>
                        <div className="mt-8 divide-y divide-[#1D2740] border-y border-[#1D2740]">
                            {faqs.map((f) => (
                                <details key={f.q} className="group py-5">
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-[#E8EDF5] marker:hidden focus-visible:outline-2 focus-visible:outline-[#7C9BFF]">
                                        {f.q}
                                        <ChevronDown size={20} className="text-[#7C9BFF] transition-transform duration-300 group-open:rotate-180" />
                                    </summary>
                                    <p className="mt-3 text-[#A5B1C4] leading-relaxed">{f.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA FINAL INSTITUCIONAL */}
                <section id="cta" ref={refCta} className="px-6 py-24">
                    <div className="mx-auto max-w-3xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight [font-family:var(--font-display)] md:text-5xl">Hablemos sobre el futuro de tu operación</h2>
                        <p className="mt-5 text-lg text-[#A5B1C4]">La primera reunión de relevamiento es sin costo. Analizamos tu caso y te proponemos un camino claro.</p>
                        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                            <a 
                                href={WA('Hola, me gustaría agendar una reunión para evaluar un sistema de gestión a medida.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackClick('whatsapp_click', 'cta_final', 'Agendar reunión')}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1F4FFF] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#1F4FFF]/20 transition-all hover:bg-[#3B63FF] hover:shadow-[#1F4FFF]/40"
                            >
                                <MessageCircle size={20} /> Agendar una reunión
                            </a>
                            <a 
                                href="/contact"
                                onClick={() => trackClick('contact_request', 'cta_final', 'Formulario de contacto')}
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E8EDF5]/20 bg-white/5 px-8 py-4 text-base font-semibold text-[#E8EDF5] transition-all hover:bg-white/10"
                            >
                                Enviar un mensaje
                            </a>
                        </div>
                    </div>
                </section>

                {/* WhatsApp Flotante (Solo móvil) */}
                <a
                    href={WA('Hola, quiero consultar por sus servicios de desarrollo.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick('mobile_cta_click', 'floating_cta', 'WhatsApp')}
                    className="fixed inset-x-6 bottom-2 z-40 flex items-center justify-center gap-2 rounded-lg bg-[#1F4FFF] py-4 font-semibold text-white shadow-xl shadow-[#1F4FFF]/30 md:hidden"
                >
                    <MessageCircle size={20} /> Consultar por WhatsApp
                </a>
            </main>
        </>
    );
}