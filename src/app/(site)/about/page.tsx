'use client';

import Image from 'next/image';
import { IBM_Plex_Sans } from 'next/font/google';
import { Code2, Target, ShieldCheck, ArrowRight, ArrowUpRight, CheckCircle2, MousePointer2 } from 'lucide-react';

import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import SchemaMarkup from '@/components/SchemaMarkup';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';

const display = IBM_Plex_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-display',
    display: 'swap',
});

const highlights = [
    'Digitalización y automatización de procesos operativos y administrativos.',
    'Integración de sistemas, APIs y bases de datos para un flujo de información unificado.',
    'Arquitecturas seguras, de alto rendimiento y propiedad intelectual de tu empresa.',
];

const stats = [
    { value: '+15', label: 'Años de experiencia' },
    { value: '100%', label: 'Código y datos de tu propiedad' },
    { value: '360°', label: 'Ciclo completo de desarrollo' },
];

const steps = [
    { step: '01', icon: Target, title: 'Relevamiento y Diseño', desc: 'Analizamos tus procesos actuales, identificamos cuellos de botella y diseñamos una arquitectura a medida antes de escribir una sola línea de código.' },
    { step: '02', icon: Code2, title: 'Desarrollo Ágil', desc: 'Construimos el sistema por etapas funcionales. Validás el progreso constantemente, asegurando que el resultado final sea exactamente lo que necesitás.' },
    { step: '03', icon: ShieldCheck, title: 'Escalabilidad y Soporte', desc: 'Entregamos un sistema documentado, con tu base de datos bajo tu control, y un plan de mantenimiento para que la tecnología crezca con tu empresa.' },
];


const button = "inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#070B12] px-8 py-4 font-bold transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none";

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

    return (
        <>
            <SchemaMarkup type="about" />
            <main className={`${display.variable} min-h-screen overflow-x-hidden bg-[#070B12] text-[#E8EDF5]`}>
                <VisitTracker pageName="about" />
                <style>{`
                    @keyframes ab-tape { to { transform: translateX(-50%); } }
                    @keyframes ab-float { 50% { transform: translateY(-14px); } }
                    .ab-tape { animation: ab-tape 28s linear infinite; }
                    .ab-float { animation: ab-float 5s ease-in-out infinite; }
                    @media (prefers-reduced-motion: reduce) { .ab-tape, .ab-float { animation: none; } }
                `}</style>

                {/* HERO */}
                <section ref={heroRef} className="relative overflow-hidden px-6 pb-24 pt-28 md:pt-36">
                    <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
                    <div className="pointer-events-none absolute -left-40 top-0 h-[550px] w-[550px] rounded-full bg-[#1F4FFF]/30 blur-[140px]" />

                    <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
                        <div>
                            <div className="mb-8 inline-block -rotate-2 border-2 border-[#C6F24E] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#C6F24E]">
                                Ingeniería de software a medida desde 2010
                            </div>

                            <h1 className="text-4xl font-bold leading-[1] tracking-tighter text-white [font-family:var(--font-display)] md:text-6xl xl:text-7xl">
                                Transformamos{' '}
                                <span className="text-transparent [-webkit-text-stroke:2px_#E8EDF5]">la complejidad de tu negocio</span>{' '}
                                en{' '}
                                <span className="mt-3 inline-block -rotate-2 bg-[#C6F24E] px-4 py-2 text-[#070B12] shadow-[10px_10px_0_#1F4FFF]">
                                    software robusto y escalable.
                                </span>
                            </h1>

                            <p className="mt-10 max-w-xl text-lg leading-relaxed text-[#A5B1C4] md:text-xl">
                                Desarrollamos sistemas que se adaptan a tu forma de trabajar, no al revés. Eliminamos las limitaciones del software genérico para potenciar tu crecimiento con tecnología propia.
                            </p>

                            <ul className="mt-8 space-y-3">
                                {highlights.map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-[#A5B1C4]">
                                        <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#C6F24E]" />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <a href="/contact" className={`${button} bg-[#1F4FFF] text-white shadow-[6px_6px_0_#C6F24E]`}>
                                    Evaluar mi proyecto <ArrowRight size={18} />
                                </a>
                                <a href="#metodologia" className="inline-flex items-center justify-center rounded-full border-2 border-white/20 px-8 py-4 font-bold transition-colors hover:border-[#C6F24E] hover:text-[#C6F24E]">
                                    Ver metodología
                                </a>
                            </div>
                        </div>

                        {/* Imagen dentro de una ventana de navegador */}
                        <div className="relative mx-auto w-full max-w-md">
                            <div aria-hidden className="absolute inset-0 rotate-6 rounded-3xl bg-[#1F4FFF]" />
                            <figure className="relative -rotate-2 overflow-hidden rounded-3xl border-2 border-[#070B12] bg-[#E8EDF5]">
                                <div aria-hidden className="flex items-center gap-2 border-b-2 border-[#070B12] px-4 py-3">
                                    <span className="h-3 w-3 rounded-full bg-[#070B12]" />
                                    <span className="h-3 w-3 rounded-full bg-[#1F4FFF]" />
                                    <span className="h-3 w-3 rounded-full border-2 border-[#070B12] bg-[#C6F24E]" />
                                    <span className="ml-2 flex-1 rounded-full bg-white px-3 py-1 font-mono text-[10px] text-[#667389]">tusistema.com</span>
                                </div>
                                <Image
                                    src="/tu5.png"
                                    alt="Arquitectura de desarrollo de software a medida"
                                    width={600}
                                    height={500}
                                    className="h-auto w-full object-cover"
                                    priority
                                />
                            </figure>
                            <div aria-hidden className="ab-float absolute -left-3 -bottom-6 rounded-2xl border-2 border-[#070B12] bg-[#C6F24E] px-5 py-3 font-bold text-[#070B12] shadow-[6px_6px_0_#070B12] md:-left-8">
                                ✓ Proceso automatizado
                            </div>
                            <MousePointer2 aria-hidden size={54} className="ab-float absolute -right-4 top-1/2 hidden fill-[#C6F24E] text-[#070B12] [animation-delay:-2s] md:block" />
                        </div>
                    </div>
                </section>

             

                {/* QUIÉN SOY + STATS */}
                <section className="relative mt-20 bg-[#1F4FFF] px-6 py-28">
                    <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
                        <div className="lg:sticky lg:top-28 lg:self-start">
                            <div className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#C6F24E]">01 — Quién soy</div>
                            <h2 className="text-5xl font-bold leading-[0.95] tracking-tighter text-white [font-family:var(--font-display)] md:text-7xl">
                                Tu departamento de IT <span className="text-[#C6F24E]">externo</span>
                            </h2>
                            <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/80">
                                Soy <strong className="text-white">Leonardo Arena</strong>. Hace más de 15 años ayudo a empresas a dejar atrás las planillas y los sistemas obsoletos. Mi enfoque no es vender un producto enlatado, sino entender tu regla de negocio y construir la herramienta tecnológica exacta que necesitas para ganar eficiencia, control y seguridad.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {stats.map((stat) => (
                                <div key={stat.label} className="rounded-3xl border-2 border-[#070B12] bg-[#E8EDF5] p-8 text-[#070B12] shadow-[10px_10px_0_#070B12] transition-all hover:-translate-y-1 hover:shadow-[10px_14px_0_#C6F24E]">
                                    <div className="text-6xl font-bold tracking-tighter [font-family:var(--font-display)] md:text-7xl">{stat.value}</div>
                                    <div className="mt-3 font-mono text-sm uppercase tracking-[0.15em] text-[#070B12]/70">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* METODOLOGÍA */}
                <section ref={metodologiaRef} id="metodologia" className="relative mx-auto max-w-7xl scroll-mt-20 px-6 py-28">
                    <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8593A8]">
                        <span className="text-[#C6F24E]">02</span>
                        <span className="h-px w-10 bg-white/20" />
                        Metodología
                    </div>
                    <h2 className="max-w-4xl text-4xl font-bold tracking-tighter text-white [font-family:var(--font-display)] md:text-6xl">
                        Cómo construimos soluciones que perduran
                    </h2>
                    <p className="mt-5 max-w-2xl text-lg text-[#A5B1C4]">
                        Un buen sistema no es solo código. Es el resultado de un proceso ordenado, transparente y orientado a resultados.
                    </p>

                    <ol className="mt-14 border-t border-white/15">
                        {steps.map((item) => (
                            <li key={item.step} className="group grid items-center gap-4 border-b border-white/15 px-4 py-9 transition-colors duration-300 hover:bg-[#C6F24E] hover:text-[#070B12] md:grid-cols-[180px_1fr_1.2fr_50px] md:gap-8">
                                <span className="text-7xl font-bold leading-none text-transparent transition-colors [-webkit-text-stroke:1.5px_#C6F24E] [font-family:var(--font-display)] group-hover:text-[#070B12] group-hover:[-webkit-text-stroke-color:#070B12] md:text-8xl">
                                    {item.step}
                                </span>
                                <div>
                                    <item.icon aria-hidden size={28} className="mb-3 text-[#C6F24E] group-hover:text-[#070B12]" />
                                    <h3 className="text-2xl font-bold tracking-tight [font-family:var(--font-display)] md:text-3xl">{item.title}</h3>
                                </div>
                                <p className="leading-relaxed text-[#A5B1C4] transition-colors group-hover:text-[#070B12]/80">{item.desc}</p>
                                <ArrowUpRight aria-hidden size={46} className="hidden opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100 md:block" />
                            </li>
                        ))}
                    </ol>
                </section>

                {/* CTA FINAL (padding extra en mobile por el botón flotante) */}
                <section ref={ctaRef} className="px-6 pb-32 md:pb-28">
                    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#C6F24E] px-6 py-24 text-center text-[#070B12]">
                        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border-[50px] border-[#070B12]/10" />
                        <div className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full border-[60px] border-[#1F4FFF]/20" />
                        <div className="relative">
                            <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-[0.98] tracking-tighter [font-family:var(--font-display)] md:text-7xl">
                                ¿Tenés un proceso que necesita digitalizarse?
                            </h2>
                            <p className="mx-auto mt-7 max-w-2xl text-lg text-[#070B12]/75">
                                No importa el rubro. Si tenés una operación que depende de esfuerzo manual, podemos construir el sistema que la automatice, la asegure y la haga escalable.
                            </p>
                            <div className="mt-10 flex flex-col items-center gap-6">
                                <a href="/contact" className={`${button} bg-[#1F4FFF] text-white shadow-[6px_6px_0_#070B12]`}>
                                    Agendar una consultoría técnica <ArrowRight size={18} />
                                </a>
                                <span className="flex items-center gap-2 text-sm font-medium">
                                    <span className="h-2 w-2 rounded-full bg-[#070B12]" />
                                    Respuesta garantizada en 24 hs
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA flotante mobile */}
                <div className="fixed bottom-6 left-0 right-0 z-40 px-6 md:hidden">
                    <a href="/contact" className="block w-full rounded-full border-2 border-[#070B12] bg-[#1F4FFF] py-4 text-center font-bold text-white shadow-[4px_4px_0_#070B12]">
                        Evaluar mi proyecto
                    </a>
                </div>
            </main>
        </>
    );
}