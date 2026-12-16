'use client';

import { useState } from 'react';
import { IBM_Plex_Sans } from 'next/font/google';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import {
  ArrowRight, CheckCircle, TrendingUp, Shield, Zap,
  Brain, AlertTriangle, BarChart3, MessageSquare, Users
} from 'lucide-react';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';

const display = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const benefits = [
  { icon: TrendingUp, title: "Previsión inteligente de operaciones", desc: "Anticipe necesidades de inventario, recursos humanos, mantenimiento o ventas — en cualquier industria.", metric: "Reducción de costos operativos: 20–35%" },
  { icon: Users, title: "Comprensión profunda del cliente", desc: "Identifique patrones de comportamiento, riesgo de abandono y oportunidades de upsell — incluso en B2B.", metric: "Retención mejorada en un 25% en clientes clave" },
  { icon: Zap, title: "Optimización de recursos y costos", desc: "Desde rutas logísticas hasta asignación de turnos o uso de energía: maximice eficiencia con modelos predictivos.", metric: "Ahorro promedio en logística: 18%" },
  { icon: AlertTriangle, title: "Alertas inteligentes y toma proactiva", desc: "Reciba avisos automáticos sobre desviaciones, fraudes operativos o caídas en rendimiento antes de que se conviertan en crisis.", metric: "Tiempo de respuesta a incidentes: -60%" },
];

const story = [
  "Sabes cuándo un cliente está a punto de irse — y actúas antes.",
  "Optimizas tus rutas de entrega y reduces costos logísticos semana a semana.",
  "Tus equipos saben qué hacer, cuándo y por qué — porque los datos les dicen cómo.",
  "Y tú... lideras con claridad, porque cada decisión está respaldada por evidencia.",
];

const mistakes = [
  { icon: AlertTriangle, title: "Comprar herramientas sin estrategia", desc: "Plataformas caras que nadie usa o que no se integran con sus datos reales. Terminan como 'elefantes blancos' tecnológicos." },
  { icon: BarChart3, title: "Confundir datos con inteligencia", desc: "Tener dashboards no significa tener insights accionables. Nosotros convertimos datos en decisiones concretas." },
  { icon: Users, title: "Ignorar la cultura de datos", desc: "El ML fracasa si el equipo no entiende cómo usarlo. Nosotros capacitamos y acompañamos en la adopción real." },
  { icon: TrendingUp, title: "No medir el ROI del proyecto", desc: "Si no sabes cuánto te está generando, no sabes si vale la pena. Nosotros definimos KPIs claros desde el día 1." },
];

const processSteps = [
  { num: "01", title: "Diagnóstico", desc: "Analizamos sus datos, sistemas y objetivos de negocio." },
  { num: "02", title: "Estrategia", desc: "Diseñamos una arquitectura de datos unificada y clara." },
  { num: "03", title: "Modelos ML a medida", desc: "Desarrollamos algoritmos específicos para su industria, datos y objetivos." },
  { num: "04", title: "Capacitación", desc: "Formamos a su equipo para aprovechar la nueva ventaja competitiva." },
];

const reasons = [
  { icon: Brain, title: "Modelos entrenados con tus datos reales", desc: "No usamos plantillas genéricas. Todo se adapta a tu operación, clientes y canales." },
  { icon: Shield, title: "Explicabilidad y control total", desc: "Sabrás por qué el sistema recomienda algo. Sin 'cajas negras'." },
  { icon: TrendingUp, title: "ROI medido mes a mes", desc: "Te mostramos cuánto estás ganando (o ahorrando) gracias a cada modelo implementado." },
];

const recommendations = [
  { label: "Qué hacer", example: '"Reponer 45 unidades del SKU-882"' },
  { label: "Por qué", example: '"Demanda esperada +72% por feriado local"' },
  { label: "Impacto estimado", example: '"+18% en ventas si actúas hoy"' },
];

const alerts = [
  '"Cliente X está en riesgo → enviar oferta ahora"',
  '"Ruta ineficiente → ahorraría 2.1 horas con ajuste"',
  '"Inventario crítico → reponer antes de las 10 AM"',
];

const sectors = [
  "Retail y e-commerce", "Logística y transporte", "Manufactura",
  "Servicios financieros", "Salud y farmacias", "Agronegocios",
  "Energía y utilities", "PYMEs con operaciones repetitivas",
];

const primaryButton = "inline-flex items-center justify-center gap-2 rounded-full bg-[#C6F24E] px-7 py-3.5 font-semibold text-[#070B12] transition-all hover:-translate-y-0.5 hover:bg-[#D3F775]";
const secondaryButton = "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-[#E8EDF5] transition-colors hover:border-white/40 hover:bg-white/5";
const heading = "text-3xl font-semibold tracking-tight text-white [font-family:var(--font-display)] md:text-5xl";
const card = "rounded-3xl border border-white/10 bg-[#0E1522] p-7 md:p-8";
const section = "relative border-t border-white/10 px-6 py-24";

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8593A8]">
      <span className="text-[#C6F24E]">{n}</span>
      <span className="h-px w-10 bg-white/20" />
      {children}
    </div>
  );
}

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function MLForBusinessPage() {
  const { scrollYProgress } = useScroll();
  const [showBar, setShowBar] = useState(false);
  useMotionValueEvent(scrollYProgress, 'change', (value) => setShowBar(value > 0.4));

  // =========================================================================
  // TRACKERS DE SECCIÓN (Con sectionName ÚNICO para el dashboard)
  // =========================================================================
  const { ref: heroRef } = useSectionTracker({
    sectionId: 'hero-ml',
    sectionName: 'ML - Hero',
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: ML - Hero'); }
  });
  const { ref: storytellingRef } = useSectionTracker({
    sectionId: 'storytelling-ml',
    sectionName: 'ML - Storytelling',
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: ML - Storytelling'); }
  });
  const { ref: benefitsRef } = useSectionTracker({
    sectionId: 'benefits-ml',
    sectionName: 'ML - Beneficios',
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: ML - Beneficios'); }
  });
  const { ref: processRef } = useSectionTracker({
    sectionId: 'proceso-ml',
    sectionName: 'ML - Proceso',
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: ML - Proceso'); }
  });
  const { ref: platformRef } = useSectionTracker({
    sectionId: 'plataforma-ml',
    sectionName: 'ML - Plataforma',
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: ML - Plataforma'); }
  });
  const { ref: sectorsRef } = useSectionTracker({
    sectionId: 'sectores-ml',
    sectionName: 'ML - Sectores',
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: ML - Sectores'); }
  });
  const { ref: ctaRef } = useSectionTracker({
    sectionId: 'cta-ml',
    sectionName: 'ML - CTA',
    minReadTime: 4000,
    onEngagement: (data) => { if (data.eventType === 'read') console.log('🎯 Leído: ML - CTA'); }
  });

  return (
    <main className={`${display.variable} min-h-screen overflow-x-hidden bg-[#070B12] text-[#E8EDF5]`}>
      {/* VisitTracker como PRIMER elemento para capturar la entrada */}
      <VisitTracker pageName="machine-learning" />

      {/* Barra de progreso */}
      <motion.div className="fixed left-0 right-0 top-0 z-50 h-0.5 origin-left bg-[#C6F24E]" style={{ scaleX: scrollYProgress }} />

      {/* HERO */}
      <section ref={heroRef} className="relative px-6 pb-24 pt-28 text-center md:pt-36">
        <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#1F4FFF]/20 blur-[140px]" />

        <Reveal className="relative mx-auto max-w-5xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#C6F24E]/40 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-[#C6F24E]">
            <Brain size={16} /> IA aplicada a resultados de negocio
          </div>

          <h1 className="text-4xl font-bold leading-[1.05] tracking-tighter text-white [font-family:var(--font-display)] md:text-7xl">
            Machine Learning para{' '}
            <span className="mt-2 inline-block bg-[#C6F24E] px-4 py-1 text-[#070B12]">Negocios Reales</span>
          </h1>
          <p className="mt-6 text-xl text-white md:text-2xl">Decida con datos, no con corazonadas.</p>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#A5B1C4]">
            Ayudamos a <strong className="text-white">PYMEs y empresas de cualquier sector</strong> a implementar inteligencia artificial que reduzca costos, aumente ventas y mejore la eficiencia operativa — sin tecnicismos innecesarios.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/contact" className={primaryButton}>Solicitar Análisis <ArrowRight size={18} /></a>
            <a href="#proceso" className={secondaryButton}>Ver cómo trabajamos</a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-[#8593A8]">
            {["Modelos explicables", "ROI medido mes a mes", "Integración con sus sistemas"].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#C6F24E]" /> {item}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* STORYTELLING */}
      <section ref={storytellingRef} className={section}>
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow n="01">Escenario</Eyebrow>
            <h2 className={heading}>Imagina esto...</h2>
          </div>
          <div>
            {story.map((text, i) => (
              <Reveal key={text} delay={i * 0.1}>
                <p className="flex gap-4 border-b border-white/10 py-5 text-lg leading-relaxed text-[#E8EDF5] md:text-xl">
                  <span className="text-[#C6F24E]">→</span> {text}
                </p>
              </Reveal>
            ))}
            <p className="mt-6 text-[#8593A8]">Eso no es ciencia ficción. Es lo que logran nuestros clientes cada día.</p>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section ref={benefitsRef} className={section}>
        <div className="mx-auto max-w-6xl">
          <Eyebrow n="02">Beneficios</Eyebrow>
          <h2 className={`${heading} max-w-3xl`}>
            ¿Qué logrará su negocio con <span className="text-[#C6F24E]">Machine Learning?</span>
          </h2>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {benefits.map((benefit, i) => (
              <Reveal key={benefit.title} delay={i * 0.1}>
                <div className={`${card} flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#C6F24E]/50`}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1F4FFF]/15 text-[#7C9BFF]">
                    <benefit.icon size={22} />
                  </div>
                  <h3 className="mb-3 mt-8 text-2xl font-semibold text-white [font-family:var(--font-display)]">{benefit.title}</h3>
                  <p className="mb-6 leading-relaxed text-[#A5B1C4]">{benefit.desc}</p>
                  <p className="mt-auto border-t border-white/10 pt-4 font-mono text-sm text-[#C6F24E]">{benefit.metric}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ERRORES COMUNES */}
      <section className="relative bg-[#cad0da] px-6 py-24 text-[#070B12]">
        <div className="mx-auto max-w-6xl">
          <div className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#1F4FFF]">03 — Errores comunes</div>
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight [font-family:var(--font-display)] md:text-5xl">
            Lo que la mayoría hace mal <span className="text-[#667389]">(y tú puedes evitar)</span>
          </h2>
          <div className="mt-14 grid gap-x-12 md:grid-cols-2">
            {mistakes.map((item) => (
              <div key={item.title} className="flex gap-4 border-t border-[#070B12]/15 py-7">
                <item.icon size={22} className="mt-1 shrink-0 text-[#1F4FFF]" />
                <div>
                  <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                  <p className="leading-relaxed text-[#070B12]/70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESO */}
      <section id="proceso" ref={processRef} className="relative scroll-mt-10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow n="04">Proceso</Eyebrow>
          <h2 className={heading}>
            Nuestro proceso de implementación <span className="text-[#8593A8]">(Sin sorpresas)</span>
          </h2>
          <ol className="mt-14 border-t border-white/10">
            {processSteps.map((step) => (
              <li key={step.num} className="group grid items-center gap-3 border-b border-white/10 py-8 md:grid-cols-[120px_1fr_1.3fr] md:gap-8">
                <span className="text-5xl font-semibold text-white/25 transition-colors [font-family:var(--font-display)] group-hover:text-[#C6F24E]">{step.num}</span>
                <h3 className="text-2xl font-semibold text-white [font-family:var(--font-display)]">{step.title}</h3>
                <p className="leading-relaxed text-[#A5B1C4]">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PRUEBA SOCIAL */}
      <section className={section}>
        <div className="mx-auto max-w-6xl">
          <Eyebrow n="05">Resultados</Eyebrow>
          <h2 className={`${heading} max-w-3xl`}>¿Por qué empresas como tú ya están usando nuestro ML?</h2>
          <p className="mt-4 text-lg text-[#A5B1C4]">
            Porque no vendemos algoritmos. Vendemos <strong className="text-white">resultados tangibles</strong>.
          </p>

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              {reasons.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1F4FFF]/15 text-[#7C9BFF]">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-white">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#A5B1C4]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Reveal className="rounded-3xl bg-[#1F4FFF] p-8 md:p-10">
              <blockquote className="text-xl leading-relaxed text-white">
                "Implementamos el sistema de alertas predictivas en nuestra operación logística y{' '}
                <strong className="text-[#C6F24E]">redujimos un 37% los retrasos en entregas</strong>.
                El modelo se entrena semanalmente con nuestros datos reales."
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C6F24E] font-bold text-[#070B12]">ML</div>
                <div>
                  <p className="font-semibold text-white">Martina L.</p>
                  <p className="text-sm text-white/70">Directora de Operaciones • Distribuidora Andina S.A.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PLATAFORMA */}
      <section ref={platformRef} className={section}>
        <div className="mx-auto max-w-6xl">
          <Eyebrow n="06">Plataforma</Eyebrow>
          <h2 className={`${heading} max-w-3xl`}>¿Cómo se ve un modelo de ML a medida en su día a día?</h2>
          <p className="mt-5 max-w-3xl text-lg text-[#A5B1C4]">
            Todo se gestiona desde una <strong className="text-white">plataforma web intuitiva</strong>,
            accesible desde cualquier dispositivo. Sin instalaciones. Sin tecnicismos. Solo decisiones inteligentes.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <div className={card}>
              <h3 className="mb-4 text-2xl font-semibold text-white [font-family:var(--font-display)]">Dashboards explicables</h3>
              <p className="mb-5 text-[#A5B1C4]">No son solo gráficos bonitos. Cada recomendación incluye:</p>
              <ul className="space-y-3 text-sm">
                {recommendations.map((item) => (
                  <li key={item.label} className="flex items-start gap-3 text-[#A5B1C4]">
                    <CheckCircle size={16} className="mt-0.5 shrink-0 text-[#C6F24E]" />
                    <span><strong className="text-[#E8EDF5]">{item.label}:</strong> {item.example}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={card}>
              <h3 className="mb-4 text-2xl font-semibold text-white [font-family:var(--font-display)]">Alertas por correo</h3>
              <p className="mb-5 text-[#A5B1C4]">
                Cuando algo requiere acción inmediata, <strong className="text-white">usted recibe una notificación directa</strong>:
              </p>
              <ul className="space-y-3 text-sm">
                {alerts.map((alert) => (
                  <li key={alert} className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3 text-[#A5B1C4]">
                    <MessageSquare size={16} className="mt-0.5 shrink-0 text-[#7C9BFF]" />
                    <span>{alert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-10 text-center text-[#8593A8]">
            <strong className="text-[#E8EDF5]">Nada se queda en "la nube técnica".</strong>{' '}
            Todo está diseñado para que su equipo <em>actúe</em>, no solo para que mire datos.
          </p>
        </div>
      </section>

      {/* SECTORES */}
      <section ref={sectorsRef} className="relative border-t border-white/10 px-6 py-16 text-center">
        <h2 className="mb-8 text-2xl font-semibold text-white [font-family:var(--font-display)]">Este enfoque funciona para:</h2>
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
          {sectors.map((sector) => (
            <span key={sector} className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-[#A5B1C4] transition-colors hover:border-[#C6F24E]/60 hover:text-white">
              {sector}
            </span>
          ))}
        </div>
      </section>

      {/* GARANTÍA */}
      <section className="relative px-6 pb-8">
        <Reveal className="mx-auto max-w-4xl">
          <div className={`${card} flex flex-col gap-6 md:flex-row md:items-start`}>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#C6F24E] text-[#070B12]">
              <Shield size={26} />
            </div>
            <div>
              <h2 className="mb-3 text-2xl font-semibold text-white [font-family:var(--font-display)]">Tu inversión está protegida</h2>
              <p className="leading-relaxed text-[#A5B1C4]">
                Si en los primeros 60 días no ves mejoras medibles en los KPIs acordados, ajustamos el modelo sin costo adicional.
              </p>
              <p className="mt-3 font-semibold text-white">Sin excusas. Sin riesgo.</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CTA FINAL */}
      <section ref={ctaRef} className="relative px-6 py-20">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#C6F24E] px-6 py-20 text-center text-[#070B12]">
          <h2 className="mx-auto max-w-4xl text-3xl font-bold tracking-tight [font-family:var(--font-display)] md:text-5xl">
            ¿Su negocio genera datos? Entonces puede transformarse con Machine Learning.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[#070B12]/75">
            Trabajamos con empresas desde 10 hasta 10,000 empleados. Si tiene operaciones, clientes o inventario, tenemos una solución basada en datos para usted.
          </p>
          <a href="/contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#070B12] px-8 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5">
            Solicitar Análisis <ArrowRight size={18} />
          </a>
          <p className="mt-6 text-sm font-medium">Sin compromiso • Evaluación personalizada • Cupos limitados esta semana</p>
        </div>
      </section>

      {/* Footer técnico (padding extra para que no lo tapen los botones fijos) */}
      <div className="mx-auto max-w-4xl border-t border-white/10 px-6 pb-28 pt-8 text-center font-mono text-xs text-[#667389]">
        <p className="mb-2">Tecnologías: Python • scikit-learn • XGBoost • Prophet • SQL • Airflow • Docker</p>
        <p>Modelos explicables con SHAP/LIME • Integración nativa con ERP, CRM y bases de datos existentes</p>
      </div>

      {/* CTA flotante mobile */}
      <div className="fixed bottom-6 left-0 right-0 z-40 px-6 md:hidden">
        <a href="/contact" className={`${primaryButton} w-full shadow-lg shadow-black/40`}>Solicitar Análisis <ArrowRight size={18} /></a>
      </div>

      {/* Barra fija desktop */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-40 hidden items-center justify-between border-t border-white/10 bg-[#070B12]/95 px-8 py-4 backdrop-blur-xl md:flex"
        initial={{ y: '100%' }}
        animate={{ y: showBar ? '0%' : '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <span className="flex items-center gap-3 text-sm text-[#A5B1C4]">
          <Brain size={20} className="text-[#C6F24E]" />
          ¿Listo para decidir con datos? <strong className="text-white">Hablemos</strong>
        </span>
        <a href="/contact" className={primaryButton}>Solicitar Análisis <ArrowRight size={18} /></a>
      </motion.div>
    </main>
  );
}