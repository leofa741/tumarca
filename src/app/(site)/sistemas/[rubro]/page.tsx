// app/(site)/sistemas/[rubro]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Playfair_Display, Inter } from 'next/font/google';
import { ArrowRight, Check, X, Stethoscope, Building2, Truck, ShieldCheck, ServerCog } from 'lucide-react';
import type { Metadata } from 'next';

import { rubros, getRubro } from '@/lib/rubros';
import { getPost } from '@/lib/posts';
import { SITE } from '@/lib/site';
import ContactCTA from '@/components/ContactCTA';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-playfair' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const icons = { stethoscope: Stethoscope, building: Building2, truck: Truck } as const;

export function generateStaticParams() {
  return rubros.map((r) => ({ rubro: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ rubro: string }> }): Promise<Metadata> {
  const { rubro } = await params;
  const r = getRubro(rubro);
  if (!r) return { title: 'No encontrado | TuMarca.ar' };
  const url = `${SITE.url}/sistemas/${r.slug}`;
  return {
    title: `${r.seoTitle} | TuMarca.ar`,
    description: r.seoDescription,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: r.seoTitle, description: r.seoDescription },
  };
}

export default async function RubroPage({ params }: { params: Promise<{ rubro: string }> }) {
  const { rubro } = await params;
  const r = getRubro(rubro);
  if (!r) notFound();

  const Icon = icons[r.icon];
  const posts = r.postSlugs.map((s) => getPost(s)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: r.seoTitle,
    description: r.seoDescription,
    url: `${SITE.url}/sistemas/${r.slug}`,
    provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
    areaServed: 'AR',
  };

  return (
    <main
      className={`min-h-screen overflow-x-hidden bg-[#0B111B] text-[#E8EDF5] ${playfair.variable} ${inter.variable} [font-family:var(--font-inter)]`}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[#1F4FFF]/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        {/* HERO */}
        <header className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#243049] bg-[#121B2A] text-[#7C9BFF]">
            <Icon size={26} />
          </div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#7C9BFF]">Sistemas para {r.name.toLowerCase()}</p>
          <h1 className="mb-5 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl [font-family:var(--font-playfair)]">
            {r.headline}
          </h1>
          <p className="text-base leading-relaxed text-[#A5B1C4] md:text-lg">{r.subheadline}</p>
        </header>

        {/* PROBLEMAS */}
        <section className="mt-16 md:mt-20" aria-labelledby="pains">
          <h2 id="pains" className="mb-6 text-center text-2xl font-bold text-white [font-family:var(--font-playfair)]">
            ¿Te pasa esto?
          </h2>
          <ul className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
            {r.pains.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-xl border border-[#243049] bg-[#121B2A] p-4">
                <X size={18} className="mt-0.5 flex-shrink-0 text-rose-400" />
                <span className="text-[#CBD5E3]">{p}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* MÓDULOS */}
        <section className="mt-16 md:mt-20" aria-labelledby="modules">
          <h2 id="modules" className="mb-2 text-center text-2xl font-bold text-white md:text-3xl [font-family:var(--font-playfair)]">
            Qué puede incluir tu sistema
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-center text-[#A5B1C4]">
            Se arma por etapas, empezando por lo que más necesitás.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {r.modules.map((m) => (
              <div key={m.title} className="rounded-xl border border-[#243049] bg-[#121B2A] p-5">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F4FFF]/15 text-[#7C9BFF]">
                  <Check size={18} />
                </div>
                <h3 className="mb-1 font-semibold text-white">{m.title}</h3>
                <p className="text-sm leading-relaxed text-[#A5B1C4]">{m.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* LO QUE YA DESARROLLÉ */}
        <section className="mt-16 md:mt-20">
          <div className="rounded-2xl border border-[#243049] bg-gradient-to-br from-[#121B2A] to-[#0F1827] p-6 md:p-10">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#7C9BFF]">Experiencia</p>
            <p className="text-lg leading-relaxed text-[#E8EDF5] md:text-xl">{r.built}</p>
          </div>
        </section>

        {/* DEL CÓDIGO AL SERVIDOR */}
        <section className="mt-16 md:mt-20" aria-labelledby="cobertura">
          <h2 id="cobertura" className="mb-8 text-center text-2xl font-bold text-white md:text-3xl [font-family:var(--font-playfair)]">
            Desarrollo y también el lugar donde vive
          </h2>
          <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#243049] bg-[#121B2A] p-6">
              <ServerCog className="mb-3 text-[#7C9BFF]" size={24} />
              <h3 className="mb-1 font-semibold text-white">Servidor y base de datos</h3>
              <p className="text-sm leading-relaxed text-[#A5B1C4]">
                Publico el sistema en servidores privados y me ocupo de la base de datos, para que haya un único responsable.
              </p>
            </div>
            <div className="rounded-xl border border-[#243049] bg-[#121B2A] p-6">
              <ShieldCheck className="mb-3 text-[#7C9BFF]" size={24} />
              <h3 className="mb-1 font-semibold text-white">Visible en Google y en la IA</h3>
              <p className="text-sm leading-relaxed text-[#A5B1C4]">
                Aplico SEO y GEO técnico: estructura, velocidad y datos estructurados para que tu sitio sea encontrado.
              </p>
            </div>
          </div>
        </section>

        {/* ARTÍCULOS RELACIONADOS */}
        {posts.length > 0 && (
          <section className="mt-16 md:mt-20" aria-labelledby="guias">
            <h2 id="guias" className="mb-6 text-center text-2xl font-bold text-white [font-family:var(--font-playfair)]">
              Guías para profundizar
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {posts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group flex flex-col rounded-xl border border-[#243049] bg-[#121B2A] p-5 transition-all hover:-translate-y-1 hover:border-[#7C9BFF]/50"
                >
                  <h3 className="mb-3 line-clamp-3 flex-grow font-semibold text-[#E8EDF5] transition-colors group-hover:text-[#7C9BFF]">
                    {p.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-sm text-[#7C9BFF] transition-all group-hover:gap-2">
                    Leer <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-16 md:mt-20">
          <ContactCTA topic={r.waTopic} />
        </div>
      </div>
    </main>
  );
}
