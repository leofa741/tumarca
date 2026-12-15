// components/ContactCTA.tsx
import Link from 'next/link';
import { MessageCircle, CalendarClock, ArrowRight } from 'lucide-react';
import { SITE, whatsappLink, isExternal } from '@/lib/site';

interface Props {
  /** Tema para el mensaje precargado. Ej: "un sistema de turnos para mi consultorio" */
  topic?: string;
  title?: string;
  text?: string;
  className?: string;
}

export default function ContactCTA({
  topic = 'un sistema web a medida',
  title = '¿Querés algo así para tu negocio?',
  text = 'Contame qué necesitás gestionar. Te respondo con una propuesta de alcance y una primera etapa para empezar.',
  className = '',
}: Props) {
  const message = `Hola, vi tu blog y me interesa ${topic}.`;
  const primaryHref = whatsappLink(message);
  const hasWhatsapp = Boolean(SITE.whatsapp);

  return (
    <section
      aria-labelledby="contact-cta-title"
      className={`relative overflow-hidden rounded-2xl border border-[#243049] bg-[#121B2A] p-6 sm:p-10 ${className}`}
    >
      <div className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-[#1F4FFF]/10 blur-3xl" />

      <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <h2
            id="contact-cta-title"
            className="text-2xl font-bold text-white md:text-3xl [font-family:var(--font-playfair)]"
          >
            {title}
          </h2>
          <p className="mt-3 max-w-xl text-[#A5B1C4] leading-relaxed">{text}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={primaryHref}
              {...(isExternal(primaryHref) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1F4FFF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3B63FF]"
            >
              <MessageCircle size={18} />
              {hasWhatsapp ? 'Escribime por WhatsApp' : 'Contame tu caso'}
            </a>

            {SITE.calendarUrl && (
              <a
                href={SITE.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#243049] bg-[#0B111B]/60 px-5 py-3 text-sm font-semibold text-[#E8EDF5] transition-colors hover:border-[#7C9BFF]/50 hover:text-[#7C9BFF]"
              >
                <CalendarClock size={18} />
                Agendar una llamada
              </a>
            )}
          </div>
        </div>

        <ol className="space-y-3 text-sm">
          {[
            ['1', 'Me contás tu caso', 'Qué hacés hoy y dónde se pierde tiempo.'],
            ['2', 'Te propongo un alcance', 'Una primera etapa clara, con prioridades.'],
            ['3', 'Decidís con información', 'Sin compromiso hasta que lo veas claro.'],
          ].map(([n, t, d]) => (
            <li key={n} className="flex gap-3">
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[#243049] bg-[#0B111B] text-xs font-semibold text-[#7C9BFF]">
                {n}
              </span>
              <span>
                <span className="block font-medium text-[#E8EDF5]">{t}</span>
                <span className="text-[#8593A8]">{d}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      {!hasWhatsapp && (
        <Link
          href={SITE.contactPath}
          className="relative mt-6 inline-flex items-center gap-1 text-sm text-[#7C9BFF] hover:underline"
        >
          Ir a la página de contacto <ArrowRight size={14} />
        </Link>
      )}
    </section>
  );
}
