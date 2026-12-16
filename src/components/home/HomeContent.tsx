'use client';

import { IBM_Plex_Sans, Inter } from 'next/font/google';
import { ArrowRight, MessageCircle, FileText, ClipboardList, Package, Wallet, Building2, Users, BarChart3, Check, ChevronDown, ShieldCheck, Zap, Layers } from 'lucide-react';
import SchemaMarkup from '../SchemaMarkup';

import { trackClick } from '@/lib/trackClick';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import HistoriasReales from '../contar';

const display = IBM_Plex_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-display',
    display: 'swap',
});
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

const WA = (msg: string) => `https://wa.me/5491141461312?text=${encodeURIComponent(msg)}`;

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
    { t: 'Presupuestos', d: 'Creación rápida, envío profesional y conversión directa a pedido.', i: FileText, span: 'lg:col-span-2' },
    { t: 'Pedidos', d: 'Trazabilidad completa: estado, responsable e historial de cambios.', i: ClipboardList, span: '' },
    { t: 'Stock', d: 'Existencias en tiempo real con bitácora de cada movimiento.', i: Package, span: '' },
    { t: 'Finanzas', d: 'Cobros, saldos pendientes y cuentas corrientes por cliente.', i: Wallet, span: 'lg:col-span-2' },
    { t: 'CRM Básico', d: 'Registro de quién consultó, qué se le ofreció y cuándo seguir.', i: Users, span: 'lg:col-span-2' },
    { t: 'Reportes', d: 'Métricas de ventas, stock y cobranzas sin armar planillas a mano.', i: BarChart3, span: '' },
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

const approach = [
    { icon: ShieldCheck, title: 'Control Total', desc: 'Tus datos no dependen de terceros ni de suscripciones mensuales a software genérico.' },
    { icon: Zap, title: 'Eficiencia Operativa', desc: 'Automatizamos las tareas repetitivas para que tu equipo se enfoque en vender y crecer.' },
    { icon: Layers, title: 'Escalabilidad', desc: 'Arquitectura modular: empezás con lo esencial y sumás funcionalidades a medida que crecés.' },
];

const card = 'group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6F24E]/40';
const h2 = 'text-3xl font-bold tracking-tight text-white [font-family:var(--font-display)] md:text-5xl';
const primary = 'inline-flex items-center justify-center gap-2 rounded-full bg-[#C6F24E] px-8 py-4 text-base font-semibold text-[#0B111B] shadow-lg shadow-[#C6F24E]/20 transition-all hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-white';
const secondary = 'group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-[#E8EDF5] backdrop-blur transition-all hover:bg-white/10';

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
    return (
        <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8593A8]">
            <span className="text-[#C6F24E]">{n}</span>
            <span className="h-px w-10 bg-white/20" />
            {children}
        </div>
    );
}

export default function HomeContent() {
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

    const { ref: refModulos } = useSectionTracker({
        sectionId: 'modulos',
        sectionName: 'Inicio - Módulos',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Inicio - Módulos'); }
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
            <VisitTracker pageName="Home" />

            <main className={`${display.variable} ${body.variable} min-h-screen overflow-x-hidden bg-[#070B12] text-[#E8EDF5] [font-family:var(--font-body)]`}>

                {/* HERO */}
                <section ref={refHero} className="relative flex min-h-[92vh] items-center overflow-hidden px-6 pb-20 pt-28">
                    <video autoPlay loop muted playsInline aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-20 motion-reduce:hidden">
                        <source src="/video/videoblocks-29331_cg_byhgow2kp_720__D.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-b from-[#070B12]/60 via-[#070B12]/80 to-[#070B12]" />
                  
                    <div className="pointer-events-none absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-[#1F4FFF]/25 blur-[130px]" />
                    <div className="pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full bg-[#C6F24E]/10 blur-[120px]" />

                    <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
                        <div className="text-center lg:text-left">
                            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#A5B1C4] backdrop-blur">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C6F24E] opacity-75 motion-reduce:animate-none" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C6F24E]" />
                                </span>
                                Desarrollo de Software & Soluciones Digitales
                            </div>

                            <h1 className="text-4xl font-bold leading-[1.02] tracking-tighter text-white [font-family:var(--font-display)] sm:text-5xl md:text-6xl xl:text-7xl">
                                Tecnología a medida que{' '}
                                <span className="my-1 inline-block -rotate-2 rounded-2xl bg-[#C6F24E] px-4 py-1 text-[#070B12]">
                                    impulsa el crecimiento
                                </span>{' '}
                                de tu empresa.
                            </h1>

                            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-[#A5B1C4] lg:mx-0">
                                Diseñamos y desarrollamos plataformas web, sistemas de gestión y soluciones digitales que centralizan tu operación. Sin atajos, con total control de tus datos.
                            </p>

                            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                                <a
                                    href={WA('Hola, me gustaría conocer más sobre sus servicios de desarrollo a medida.')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackClick('whatsapp_click', 'hero_video', 'Contactar por WhatsApp')}
                                    className={primary}
                                >
                                    <MessageCircle size={18} /> Hablemos de tu proyecto
                                </a>
                                <a href="#soluciones" className={secondary}>
                                    Ver cómo funciona <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                                </a>
                            </div>
                        </div>

                        {/* Mini panel del sistema */}
                        <div className="relative mx-auto w-full max-w-md" aria-hidden>
                            <div className="absolute inset-0 rotate-6 rounded-3xl bg-gradient-to-br from-[#1F4FFF] to-[#7C9BFF] opacity-30" />
                            <div className="relative -rotate-1 rounded-3xl border border-white/10 bg-[#0D1522]/90 p-5 shadow-2xl backdrop-blur-xl transition-transform duration-500 hover:rotate-0">
                                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                    <div>
                                        <p className="font-mono text-[10px] uppercase tracking-widest text-[#8593A8]">Vista de ejemplo</p>
                                        <p className="mt-1 font-semibold text-white">Bitácora de stock</p>
                                    </div>
                                    <span className="rounded-full bg-[#3DD598]/15 px-3 py-1 text-[11px] font-medium text-[#3DD598]">● En vivo</span>
                                </div>
                                <ul className="divide-y divide-white/5">
                                    {ledger.map(([time, type, item, qty], i) => (
                                        <li key={i} className="flex items-center gap-3 py-3">
                                            <span className="font-mono text-[11px] text-[#667389]">{time}</span>
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm text-[#E8EDF5]">{item}</p>
                                                <p className="text-[11px] text-[#8593A8]">{type}</p>
                                            </div>
                                            <span className={`rounded-lg px-2 py-1 font-mono text-xs font-semibold ${qty.startsWith('+') ? 'bg-[#C6F24E]/15 text-[#C6F24E]' : 'bg-[#7C9BFF]/10 text-[#7C9BFF]'}`}>{qty}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ENFOQUE */}
                <section id="soluciones" ref={refSoluciones} className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
                    <Eyebrow n="01">Nuestro enfoque</Eyebrow>
                    <div className="grid gap-4 md:grid-cols-2 md:grid-rows-2">
                        {approach.map((item, i) => (
                            <div key={item.title} className={`${card} flex flex-col justify-between p-8 ${i === 0 ? 'min-h-[320px] !border-transparent !bg-[#C6F24E] text-[#070B12] md:row-span-2 md:p-12' : 'min-h-[200px]'}`}>
                                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${i === 0 ? 'bg-[#070B12] text-[#C6F24E]' : 'bg-[#1F4FFF]/15 text-[#7C9BFF]'}`}>
                                    <item.icon size={24} />
                                </div>
                                <div className="relative mt-8">
                                    <h3 className={`font-bold tracking-tight [font-family:var(--font-display)] ${i === 0 ? 'text-4xl md:text-6xl' : 'text-2xl text-white'}`}>{item.title}</h3>
                                    <p className={`mt-3 max-w-md leading-relaxed ${i === 0 ? 'text-lg text-[#070B12]/75' : 'text-[#A5B1C4]'}`}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <HistoriasReales whatsappUrl={WA('Hola, me gustaría conocer más sobre sus servicios de desarrollo a medida.')} />

                {/* PROBLEMAS */}
                <section className="mx-auto max-w-7xl px-6 py-24">
                    <Eyebrow n="02">El problema</Eyebrow>
                    <h2 className={h2}>¿Tu operación se siente así?</h2>
                    <ul className="mt-10 grid gap-4 md:grid-cols-2">
                        {problems.map((p, i) => (
                            <li key={p} className={`${card} min-h-[190px] p-8`}>
                                <span className="absolute -right-2 -top-6 text-[9rem] font-bold leading-none text-white/[0.04] transition-colors [font-family:var(--font-display)] group-hover:text-[#C6F24E]/10" aria-hidden>
                                    0{i + 1}
                                </span>
                                <span className="font-mono text-xs text-[#C6F24E]">0{i + 1}</span>
                                <p className="relative mt-8 max-w-sm text-xl leading-snug text-[#E8EDF5]">{p}</p>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-10 max-w-3xl border-l-2 border-[#C6F24E] pl-6 text-xl text-[#A5B1C4]">Un sistema propio centraliza la información y elimina la dependencia de la memoria o las buenas intenciones de cada persona.</p>
                </section>

                {/* CASOS */}
                <section id="casos" className="mx-auto max-w-7xl px-6 py-24">
                    <Eyebrow n="03">Casos</Eyebrow>
                    <h2 className={`${h2} max-w-3xl`}>Proyectos que ya están generando impacto</h2>
                    <div className="mt-10 grid gap-5 lg:grid-cols-2">
                        {cases.map((c, i) => (
                            <article key={c.name} className={`${card} flex flex-col`}>
                                <div className={`relative flex h-44 items-center justify-center overflow-hidden ${i === 0 ? 'bg-gradient-to-br from-[#1F4FFF] to-[#0B1E66]' : 'bg-gradient-to-br from-[#7C9BFF] to-[#1F4FFF]'}`}>
                                    <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[28px] border-white/10" />
                                    <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-[#C6F24E]/20 blur-2xl" />
                                    <div className="flex h-20 w-20 -rotate-6 items-center justify-center rounded-3xl bg-[#C6F24E] text-[#070B12] shadow-2xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                                        <c.icon size={38} aria-hidden />
                                    </div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-white [font-family:var(--font-display)]">{c.name}</h3>
                                    <p className="mt-4 text-[#A5B1C4]"><strong className="text-[#E8EDF5]">El desafío:</strong> {c.problem}</p>
                                    <p className="mt-2 text-[#A5B1C4]"><strong className="text-[#E8EDF5]">Nuestra solución:</strong> {c.built}</p>
                                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                                        {c.features.map((f) => (
                                            <li key={f} className="flex gap-3 text-sm text-[#CBD5E3]">
                                                <Check size={18} className="mt-0.5 shrink-0 text-[#C6F24E]" aria-hidden />{f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* MÓDULOS */}
                <section id="modulos" ref={refModulos} className="relative overflow-hidden border-y border-white/10 bg-[#0B111B] px-6 py-24">
                    <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[#1F4FFF]/15 blur-[130px]" />
                    <div className="relative mx-auto max-w-7xl">
                        <Eyebrow n="04">Módulos</Eyebrow>
                        <h2 className={h2}>Arquitectura modular</h2>
                        <p className="mt-5 max-w-2xl text-lg text-[#B8C3D4]">No pagás por funcionalidades que no usás. Empezamos con el núcleo y escalamos según tu necesidad.</p>
                        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {modules.map((m) => (
                                <div key={m.t} className={`${card} ${m.span} min-h-[210px] p-7`}>
                                    <m.i className="absolute -bottom-8 -right-6 text-white/[0.035] transition-all duration-500 group-hover:-rotate-12 group-hover:text-[#C6F24E]/10" size={190} strokeWidth={1} aria-hidden />
                                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1F4FFF]/15 text-[#7C9BFF] transition-colors group-hover:bg-[#C6F24E] group-hover:text-[#070B12]">
                                        <m.i size={21} aria-hidden />
                                    </div>
                                    <h3 className="relative mt-8 text-xl font-semibold text-white [font-family:var(--font-display)]">{m.t}</h3>
                                    <p className="relative mt-2 max-w-sm text-sm leading-relaxed text-[#B8C3D4]">{m.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PROCESO */}
                <section id="proceso" className="mx-auto max-w-7xl px-6 py-24">
                    <Eyebrow n="05">Proceso</Eyebrow>
                    <h2 className={h2}>Metodología de trabajo</h2>
                    <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {steps.map((s, i) => (
                            <li key={s.t} className={`${card} p-7`}>
                                <span className="block text-7xl font-bold leading-none text-transparent transition-colors duration-300 [-webkit-text-stroke:1.5px_#C6F24E] [font-family:var(--font-display)] group-hover:text-[#C6F24E]">
                                    0{i + 1}
                                </span>
                                <h3 className="mt-10 text-xl font-bold text-white [font-family:var(--font-display)]">{s.t}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#A5B1C4]">{s.d}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* FAQ */}
                <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[0.8fr_1.2fr]">
                    <div>
                        <Eyebrow n="06">Dudas</Eyebrow>
                        <h2 className={h2}>Preguntas frecuentes</h2>
                    </div>
                    <div className="space-y-3">
                        {faqs.map((f) => (
                            <details key={f.q} className="group rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 transition-colors open:border-[#C6F24E]/40 open:bg-white/[0.05]">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#E8EDF5] focus-visible:outline-2 focus-visible:outline-[#C6F24E] [&::-webkit-details-marker]:hidden">
                                    {f.q}
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-[#C6F24E] transition-all duration-300 group-open:rotate-180 group-open:bg-[#C6F24E] group-open:text-[#070B12]">
                                        <ChevronDown size={20} aria-hidden />
                                    </span>
                                </summary>
                                <p className="mt-3 pr-12 leading-relaxed text-[#A5B1C4]">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section id="cta" ref={refCta} className="px-6 pb-28 pt-10">
                    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#1F4FFF] px-6 py-24 text-center">
                        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border-[50px] border-white/10" />
                        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#C6F24E]/25 blur-3xl" />
                        <div className="relative mx-auto max-w-3xl">
                            <h2 className={`${h2} lg:!text-6xl`}>Hablemos sobre el futuro de tu operación</h2>
                            <p className="mt-6 text-lg text-white/80">La primera reunión de relevamiento es sin costo. Analizamos tu caso y te proponemos un camino claro.</p>
                            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
                                <a
                                    href={WA('Hola, me gustaría agendar una reunión para evaluar un sistema de gestión a medida.')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackClick('whatsapp_click', 'cta_final', 'Agendar reunión')}
                                    className={primary}
                                >
                                    <MessageCircle size={20} /> Agendar una reunión
                                </a>
                                <a
                                    href="/contact"
                                    onClick={() => trackClick('contact_request', 'cta_final', 'Formulario de contacto')}
                                    className={secondary}
                                >
                                    Enviar un mensaje
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* WhatsApp Flotante (Solo móvil) */}
                <a
                    href={WA('Hola, quiero consultar por sus servicios de desarrollo.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick('mobile_cta_click', 'floating_cta', 'WhatsApp')}
                    className="fixed inset-x-6 bottom-2 z-40 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-4 font-semibold text-white shadow-xl shadow-black/40 md:hidden"
                >
                    <MessageCircle size={20} /> Consultar por WhatsApp
                </a>
            </main>
        </>
    );
}