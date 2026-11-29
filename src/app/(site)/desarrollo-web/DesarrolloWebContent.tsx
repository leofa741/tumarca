'use client';

import { Globe, ShoppingCart, Code, Zap, Shield, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react";
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';

export default function DesarrolloWebContent() {
    // =========================================================================
    // TRACKERS DE SECCIÓN AVANZADOS (Con nombres únicos para el dashboard)
    // =========================================================================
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
    
    const { ref: refEstandares } = useSectionTracker({ 
        sectionId: 'estandares-dw', 
        sectionName: 'Desarrollo Web - Estándares',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Desarrollo Web - Estándares'); }
    });
    
    const { ref: refProceso } = useSectionTracker({ 
        sectionId: 'proceso-dw', 
        sectionName: 'Desarrollo Web - Proceso',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Desarrollo Web - Proceso'); }
    });
    
    const { ref: refCta } = useSectionTracker({ 
        sectionId: 'cta-dw', 
        sectionName: 'Desarrollo Web - CTA',
        minReadTime: 3000,
        onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Sección leída: Desarrollo Web - CTA'); }
    });

    return (
        <main className="min-h-screen bg-[#0B111B] text-[#E8EDF5]">
            
            {/* 1. VisitTracker como PRIMER elemento absoluto para capturar la entrada inmediatamente */}
            <VisitTracker pageName="desarrollo-web" />

            {/* Fondo ambiental sutil */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#1F4FFF]/5 rounded-full blur-[120px]" />
            </div>

            {/* HERO */}
            <section ref={refHero} className="relative mx-auto max-w-5xl px-6 py-20 md:py-32 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#243049] bg-[#121B2A] px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-[#7C9BFF] mb-8">
                    Desarrollo Web Estratégico
                </div>

                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white [font-family:var(--font-playfair)] mb-6 leading-[1.1]">
                    Tu sitio web no es un gasto.<br />
                    <span className="text-[#7C9BFF]">Es tu mejor vendedor.</span>
                </h1>
                
                <p className="text-lg md:text-xl text-[#A5B1C4] max-w-3xl mx-auto mb-10 leading-relaxed">
                    Diseñamos y desarrollamos plataformas web rápidas, seguras y optimizadas para convertir visitas en clientes reales, sin depender de plantillas genéricas.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    {['Rendimiento extremo (<1.5s)', 'SEO técnico nativo', 'Código 100% de tu propiedad'].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 rounded-lg border border-[#243049] bg-[#121B2A]/50 px-4 py-2 text-sm text-[#E8EDF5]">
                            <CheckCircle2 size={16} className="text-[#3DD598]" />
                            {item}
                        </div>
                    ))}
                </div>
            </section>

            {/* SERVICIOS */}
            <section ref={refServicios} className="relative mx-auto max-w-6xl px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white [font-family:var(--font-playfair)] md:text-4xl">
                        Soluciones digitales a tu medida
                    </h2>
                    <p className="mt-3 text-[#A5B1C4] max-w-2xl mx-auto">
                        No importa el tamaño de tu empresa, construimos la herramienta exacta que necesitas para crecer.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        {
                            icon: Globe,
                            title: "Sitios Web Corporativos",
                            desc: "Presencia digital profesional que transmite autoridad. Diseño premium, carga ultrarrápida y optimizado para captar leads."
                        },
                        {
                            icon: ShoppingCart,
                            title: "E-commerce a Medida",
                            desc: "Plataformas de venta online seguras y escalables. Integración con pasarelas de pago, gestión de stock y experiencia de compra fluida."
                        },
                        {
                            icon: Code,
                            title: "Aplicaciones Web (SaaS)",
                            desc: "Sistemas internos o productos digitales para automatizar procesos, gestionar equipos o lanzar nuevos modelos de negocio."
                        }
                    ].map((service, i) => (
                        <div key={i} className="group rounded-xl border border-[#243049] bg-[#121B2A] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C9BFF]/50">
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#1F4FFF]/10 text-[#7C9BFF]">
                                <service.icon size={24} />
                            </div>
                            <h3 className="mb-3 text-xl font-semibold text-[#E8EDF5]">{service.title}</h3>
                            <p className="text-sm leading-relaxed text-[#A5B1C4]">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ESTÁNDARES DE CALIDAD */}
            <section ref={refEstandares} className="relative border-y border-[#243049] bg-[#121B2A] px-6 py-20">
                <div className="mx-auto max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-white [font-family:var(--font-playfair)] md:text-4xl mb-6">
                                Estándares que nos <span className="text-[#7C9BFF]">diferencian</span>
                            </h2>
                            <p className="text-[#A5B1C4] leading-relaxed mb-8">
                                Muchos desarrolladores entregan "código que funciona". Nosotros entregamos activos digitales diseñados para rendir, escalar y posicionar tu marca desde el primer día.
                            </p>
                            <a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#1F4FFF] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#3B63FF]">
                                Hablemos de tu proyecto <ArrowRight size={18} />
                            </a>
                        </div>

                        <div className="space-y-6">
                            {[
                                { icon: Zap, title: "Velocidad de carga", desc: "Optimización extrema para que tu sitio cargue en menos de 1.5 segundos, mejorando la experiencia y el ranking en Google." },
                                { icon: Shield, title: "Seguridad y Propiedad", desc: "Tú eres el dueño absoluto de tu código, tu dominio y tus datos. Sin letras chicas ni dependencias eternas." },
                                { icon: TrendingUp, title: "SEO Técnico Nativo", desc: "La estructura, las metaetiquetas y la velocidad se construyen pensando en los algoritmos de búsqueda desde el día uno." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1F4FFF]/10 text-[#7C9BFF]">
                                        <item.icon size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-[#E8EDF5]">{item.title}</h4>
                                        <p className="mt-1 text-sm text-[#A5B1C4]">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* PROCESO */}
            <section ref={refProceso} className="relative mx-auto max-w-6xl px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white [font-family:var(--font-playfair)] md:text-4xl">
                        Un proceso transparente, sin sorpresas
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {[
                        { step: "01", title: "Relevamiento", desc: "Analizamos tus objetivos, audiencia y competencia para definir el alcance exacto." },
                        { step: "02", title: "Diseño", desc: "Creamos prototipos visuales interactivos. Tú apruebas la estética antes de que escribamos código." },
                        { step: "03", title: "Desarrollo", desc: "Construcción ágil con revisiones periódicas para asegurar que todo funcione a la perfección." },
                        { step: "04", title: "Lanzamiento", desc: "Puesta en producción, capacitación a tu equipo y soporte técnico post-lanzamiento." }
                    ].map((item, i) => (
                        <div key={i} className="relative border-t-2 border-[#1F4FFF] pt-6">
                            <span className="absolute -top-3.5 left-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#0B111B] border-2 border-[#1F4FFF] text-xs font-bold text-[#7C9BFF]">
                                {item.step}
                            </span>
                            <h3 className="text-lg font-bold text-[#E8EDF5] mb-2">{item.title}</h3>
                            <p className="text-sm leading-relaxed text-[#A5B1C4]">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA FINAL */}
            <section ref={refCta} className="relative mx-auto max-w-4xl px-6 py-20">
                <div className="rounded-2xl border border-[#243049] bg-[#121B2A] p-8 md:p-12 text-center">
                    <h2 className="text-3xl font-bold text-white [font-family:var(--font-playfair)] md:text-4xl mb-4">
                        ¿Listo para profesionalizar tu presencia digital?
                    </h2>
                    <p className="text-[#A5B1C4] max-w-2xl mx-auto mb-8 text-lg">
                        Agenda una consultoría gratuita. Analizaremos tu situación actual y te propondremos una hoja de ruta clara, sin compromisos.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#1F4FFF] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#3B63FF]">
                            Agendar consultoría gratuita <ArrowRight size={18} />
                        </a>
                        <span className="flex items-center gap-2 text-sm text-[#8593A8]">
                            <span className="h-2 w-2 rounded-full bg-[#3DD598]" />
                            Respuesta garantizada en 24 hs
                        </span>
                    </div>
                </div>
            </section>
        </main>
    );
}