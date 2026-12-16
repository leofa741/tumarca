'use client';

import { IBM_Plex_Sans } from 'next/font/google';
import { Globe, ShoppingCart, Code, Zap, Shield, TrendingUp, ArrowRight, ArrowUpRight, CheckCircle2, MousePointer2 } from "lucide-react";
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';

const display = IBM_Plex_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-display',
    display: 'swap',
});

const services = [
    { icon: Globe, title: "Sitios Web Corporativos", desc: "Presencia digital profesional que transmite autoridad. Diseño premium, carga ultrarrápida y optimizado para captar leads.", style: "bg-[#C6F24E] text-[#070B12] md:-rotate-2" },
    { icon: ShoppingCart, title: "E-commerce a Medida", desc: "Plataformas de venta online seguras y escalables. Integración con pasarelas de pago, gestión de stock y experiencia de compra fluida.", style: "bg-[#1F4FFF] text-white md:translate-y-10 md:rotate-1" },
    { icon: Code, title: "Aplicaciones Web (SaaS)", desc: "Sistemas internos o productos digitales para automatizar procesos, gestionar equipos o lanzar nuevos modelos de negocio.", style: "bg-[#E8EDF5] text-[#070B12] md:-rotate-1" },
];

const standards = [
    { icon: Zap, title: "Velocidad de carga", desc: "Optimización extrema para que tu sitio cargue en menos de 1.5 segundos, mejorando la experiencia y el ranking en Google." },
    { icon: Shield, title: "Seguridad y Propiedad", desc: "Tú eres el dueño absoluto de tu código, tu dominio y tus datos. Sin letras chicas ni dependencias eternas." },
    { icon: TrendingUp, title: "SEO Técnico Nativo", desc: "La estructura, las metaetiquetas y la velocidad se construyen pensando en los algoritmos de búsqueda desde el día uno." },
];

const steps = [
    { step: "01", title: "Relevamiento", desc: "Analizamos tus objetivos, audiencia y competencia para definir el alcance exacto." },
    { step: "02", title: "Diseño", desc: "Creamos prototipos visuales interactivos. Tú apruebas la estética antes de que escribamos código." },
    { step: "03", title: "Desarrollo", desc: "Construcción ágil con revisiones periódicas para asegurar que todo funcione a la perfección." },
    { step: "04", title: "Lanzamiento", desc: "Puesta en producción, capacitación a tu equipo y soporte técnico post-lanzamiento." },
];

const tape = ['Diseño', 'Desarrollo', 'E-commerce', 'SaaS', 'SEO', 'Velocidad', 'Sin plantillas'];

const button = "inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#070B12] px-8 py-4 font-bold transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none";

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
    return (
        <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8593A8]">
            <span className="text-[#C6F24E]">{n}</span>
            <span className="h-px w-10 bg-white/20" />
            {children}
        </div>
    );
}

export default function DesarrolloWebContent() {
    const { ref: refHero } = useSectionTracker({
        sectionId: 'hero-dw',
        sectionName: 'Desarrollo Web - Hero',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Desarrollo Web - Hero'); }
    });

    const { ref: refServicios } = useSectionTracker({
        sectionId: 'servicios-dw',
        sectionName: 'Desarrollo Web - Servicios',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Desarrollo Web - Servicios'); }
    });

    const { ref: refProceso } = useSectionTracker({
        sectionId: 'proceso-dw',
        sectionName: 'Desarrollo Web - Proceso',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Desarrollo Web - Proceso'); }
    });

    return (
        <main className={`${display.variable} min-h-screen overflow-x-hidden bg-[#070B12] text-[#E8EDF5]`}>
            <VisitTracker pageName="desarrollo-web" />
            <style>{`
                @keyframes dw-tape { to { transform: translateX(-50%); } }
                @keyframes dw-float { 50% { transform: translateY(-14px); } }
                .dw-tape { animation: dw-tape 28s linear infinite; }
                .dw-float { animation: dw-float 5s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) { .dw-tape, .dw-float { animation: none; } }
            `}</style>

            {/* HERO */}
            <section ref={refHero} className="relative overflow-hidden px-6 pb-24 pt-28 md:pt-36">
                <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
                <div className="pointer-events-none absolute -left-40 top-0 h-[550px] w-[550px] rounded-full bg-[#1F4FFF]/30 blur-[140px]" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
                    <div>
                        <div className="mb-8 inline-block -rotate-2 border-2 border-[#C6F24E] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#C6F24E]">
                            Desarrollo Web Estratégico
                        </div>

                        <h1 className="text-5xl font-bold leading-[0.95] tracking-tighter text-white [font-family:var(--font-display)] md:text-7xl xl:text-8xl">
                            Tu sitio web{' '}
                            <span className="text-transparent [-webkit-text-stroke:2px_#E8EDF5]">no es un gasto.</span>{' '}
                            <span className="mt-3 inline-block -rotate-2 bg-[#C6F24E] px-4 py-2 text-[#070B12] shadow-[10px_10px_0_#1F4FFF]">
                                Es tu mejor vendedor.
                            </span>
                        </h1>

                        <p className="mt-10 max-w-xl text-lg leading-relaxed text-[#A5B1C4] md:text-xl">
                            Diseñamos y desarrollamos plataformas web rápidas, seguras y optimizadas para convertir visitas en clientes reales, sin depender de plantillas genéricas.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            {['Rendimiento extremo (<1.5s)', 'SEO técnico nativo', 'Código 100% de tu propiedad'].map((item) => (
                                <div key={item} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm backdrop-blur">
                                    <CheckCircle2 size={16} className="shrink-0 text-[#C6F24E]" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Composición: ventana de navegador */}
                    <div aria-hidden className="relative mx-auto hidden w-full max-w-md md:block">
                        <div className="absolute inset-0 rotate-6 rounded-3xl bg-[#1F4FFF]" />
                        <div className="relative -rotate-2 overflow-hidden rounded-3xl border-2 border-[#070B12] bg-[#E8EDF5]">
                            <div className="flex items-center gap-2 border-b-2 border-[#070B12] px-4 py-3">
                                <span className="h-3 w-3 rounded-full bg-[#070B12]" />
                                <span className="h-3 w-3 rounded-full bg-[#1F4FFF]" />
                                <span className="h-3 w-3 rounded-full border-2 border-[#070B12] bg-[#C6F24E]" />
                                <span className="ml-2 flex-1 rounded-full bg-white px-3 py-1 font-mono text-[10px] text-[#667389]">tuempresa.com</span>
                            </div>
                            <div className="space-y-4 p-6">
                                <div className="h-5 w-4/5 rounded-full bg-[#070B12]" />
                                <div className="h-5 w-3/5 rounded-full bg-[#070B12]" />
                                <div className="h-2.5 w-full rounded-full bg-[#070B12]/15" />
                                <div className="h-2.5 w-2/3 rounded-full bg-[#070B12]/15" />
                                <div className="w-fit rounded-full bg-[#1F4FFF] px-6 py-2.5 text-sm font-bold text-white">Comprar</div>
                                <div className="grid grid-cols-3 gap-3 pt-3">
                                    <div className="h-24 rounded-2xl bg-[#C6F24E]" />
                                    <div className="h-24 rounded-2xl bg-[#7C9BFF]" />
                                    <div className="h-24 rounded-2xl bg-[#070B12]" />
                                </div>
                            </div>
                        </div>
                        <div className="dw-float absolute -left-8 bottom-12 rounded-2xl border-2 border-[#070B12] bg-[#C6F24E] px-5 py-3 font-bold text-[#070B12] shadow-[6px_6px_0_#070B12]">
                            + Nuevo cliente
                        </div>
                        <MousePointer2 size={54} className="dw-float absolute -right-4 top-1/2 fill-[#C6F24E] text-[#070B12] [animation-delay:-2s]" />
                    </div>
                </div>
            </section>

            {/* CINTA */}
            <div aria-hidden className="relative -mx-4 -rotate-2 overflow-hidden border-y-2 border-[#070B12] bg-[#C6F24E] py-4 text-[#070B12]">
                <div className="dw-tape flex w-max">
                    {[0, 1].map((copy) => (
                        <div key={copy} className="flex shrink-0">
                            {[...tape, ...tape].map((word, i) => (
                                <span key={i} className="flex items-center gap-8 pr-8 text-2xl font-bold uppercase tracking-tight [font-family:var(--font-display)]">
                                    {word}<span>✦</span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* SERVICIOS */}
            <section ref={refServicios} className="relative mx-auto max-w-7xl px-6 pb-28 pt-28">
                <Eyebrow n="01">Servicios</Eyebrow>
                <h2 className="max-w-4xl text-4xl font-bold tracking-tighter text-white [font-family:var(--font-display)] md:text-6xl">
                    Soluciones digitales a tu medida
                </h2>
                <p className="mt-5 max-w-2xl text-lg text-[#A5B1C4]">
                    No importa el tamaño de tu empresa, construimos la herramienta exacta que necesitas para crecer.
                </p>

                <div className="mt-16 grid gap-6 md:grid-cols-3 md:pb-10">
                    {services.map((s, i) => (
                        <div key={s.title} className={`${s.style} group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[2rem] p-8 transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.03]`}>
                            <s.icon aria-hidden size={240} strokeWidth={1} className="absolute -right-14 -top-10 opacity-10 transition-transform duration-500 group-hover:-rotate-12" />
                            <div className="relative flex items-start justify-between">
                                <span className="font-mono text-sm">/0{i + 1}</span>
                                <s.icon size={38} />
                            </div>
                            <div className="relative">
                                <h3 className="text-3xl font-bold leading-tight tracking-tight [font-family:var(--font-display)]">{s.title}</h3>
                                <p className="mt-4 leading-relaxed opacity-80">{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ESTÁNDARES */}
            <section className="relative bg-[#1F4FFF] px-6 py-28">
                <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
                    <div className="lg:sticky lg:top-28 lg:self-start">
                        <div className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#C6F24E]">02 — Estándares</div>
                        <h2 className="text-5xl font-bold leading-[0.95] tracking-tighter text-white [font-family:var(--font-display)] md:text-7xl">
                            Estándares que nos <span className="text-[#C6F24E]">diferencian</span>
                        </h2>
                        <p className="mb-10 mt-7 max-w-lg text-lg leading-relaxed text-white/80">
                            Muchos desarrolladores entregan &quot;código que funciona&quot;. Nosotros entregamos activos digitales diseñados para rendir, escalar y posicionar tu marca desde el primer día.
                        </p>
                        <a href="/contact" className={`${button} bg-[#C6F24E] text-[#070B12] shadow-[6px_6px_0_#070B12]`}>
                            Hablemos de tu proyecto <ArrowRight size={18} />
                        </a>
                    </div>

                    <div className="space-y-6">
                        {standards.map((item) => (
                            <div key={item.title} className="rounded-3xl border-2 border-[#070B12] bg-[#E8EDF5] p-8 text-[#070B12] shadow-[10px_10px_0_#070B12] transition-all hover:-translate-y-1 hover:shadow-[10px_14px_0_#C6F24E]">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#070B12] bg-[#C6F24E]">
                                    <item.icon size={28} />
                                </div>
                                <h3 className="mt-8 text-2xl font-bold [font-family:var(--font-display)]">{item.title}</h3>
                                <p className="mt-2 leading-relaxed text-[#070B12]/70">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROCESO */}
            <section ref={refProceso} className="relative mx-auto max-w-7xl px-6 py-28">
                <Eyebrow n="03">Proceso</Eyebrow>
                <h2 className="max-w-4xl text-4xl font-bold tracking-tighter text-white [font-family:var(--font-display)] md:text-6xl">
                    Un proceso transparente, sin sorpresas
                </h2>

                <ol className="mt-14 border-t border-white/15">
                    {steps.map((item) => (
                        <li key={item.step} className="group grid items-center gap-4 border-b border-white/15 px-4 py-9 transition-colors duration-300 hover:bg-[#C6F24E] hover:text-[#070B12] md:grid-cols-[180px_1fr_1.2fr_50px] md:gap-8">
                            <span className="text-7xl font-bold leading-none text-transparent transition-colors [-webkit-text-stroke:1.5px_#C6F24E] [font-family:var(--font-display)] group-hover:text-[#070B12] group-hover:[-webkit-text-stroke-color:#070B12] md:text-8xl">
                                {item.step}
                            </span>
                            <h3 className="text-2xl font-bold tracking-tight [font-family:var(--font-display)] md:text-4xl">{item.title}</h3>
                            <p className="leading-relaxed text-[#A5B1C4] transition-colors group-hover:text-[#070B12]/80">{item.desc}</p>
                            <ArrowUpRight aria-hidden size={46} className="hidden opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100 md:block" />
                        </li>
                    ))}
                </ol>
            </section>

            {/* CTA FINAL */}
            <section className="px-6 pb-28">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#C6F24E] px-6 py-24 text-center text-[#070B12]">
                    <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border-[50px] border-[#070B12]/10" />
                    <div className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full border-[60px] border-[#1F4FFF]/20" />
                    <div className="relative">
                        <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-[0.98] tracking-tighter [font-family:var(--font-display)] md:text-7xl">
                            ¿Listo para profesionalizar tu presencia digital?
                        </h2>
                        <p className="mx-auto mt-7 max-w-2xl text-lg text-[#070B12]/75">
                            Agenda una consultoría gratuita. Analizaremos tu situación actual y te propondremos una hoja de ruta clara, sin compromisos.
                        </p>
                        <div className="mt-10 flex flex-col items-center gap-6">
                            <a href="/contact" className={`${button} bg-[#1F4FFF] text-white shadow-[6px_6px_0_#070B12]`}>
                                Agendar consultoría gratuita <ArrowRight size={18} />
                            </a>
                            <span className="flex items-center gap-2 text-sm font-medium">
                                <span className="h-2 w-2 rounded-full bg-[#070B12]" />
                                Respuesta garantizada en 24 hs
                            </span>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}