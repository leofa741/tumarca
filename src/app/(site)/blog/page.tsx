// app/(site)/blog/page.tsx
import Link from 'next/link';
import { Playfair_Display, Inter } from 'next/font/google';
import { ArrowRight, Clock, Stethoscope, Building2, Truck } from 'lucide-react';
import type { Metadata } from 'next';

import posts, { CATEGORIES } from '@/lib/posts';
import { rubros } from '@/lib/rubros';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import ContactCTA from '@/components/ContactCTA';
import PostCover from '@/components/blog/PostCover';
import { CATEGORY_META } from '@/components/blog/categories';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-playfair' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Blog de sistemas web a medida | TuMarca.ar',
  description:
    'Guías para consultorios, inmobiliarias y distribuidoras: turnos, pedidos, stock, servidores e inteligencia artificial aplicada a la gestión.',
  alternates: { canonical: 'https://www.tumarca.ar/blog' },
  openGraph: {
    title: 'Blog de sistemas web a medida | TuMarca.ar',
    description:
      'Guías para consultorios, inmobiliarias y distribuidoras: turnos, pedidos, stock, servidores e IA aplicada a la gestión.',
    images: [{ url: 'https://www.tumarca.ar/marca-2-ar.png', width: 800, height: 600, alt: 'TuMarca.ar' }],
  },
};

const rubroIcons = { stethoscope: Stethoscope, building: Building2, truck: Truck } as const;

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const active = CATEGORIES.find((c) => c === cat);
  const list = active ? posts.filter((p) => p.category === active) : posts;
  const [featured, ...rest] = list;

  return (
    <main
      className={`min-h-screen overflow-x-hidden bg-[#0B111B] text-[#E8EDF5] ${playfair.variable} ${inter.variable} [font-family:var(--font-inter)]`}
    >
      <VisitTracker pageName="blog" />

      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[#1F4FFF]/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        {/* HERO */}
        <header className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-white md:mb-5 md:text-5xl [font-family:var(--font-playfair)]">
            Guías para ordenar tu operación con <span className="text-[#7C9BFF]">sistemas a medida</span>
          </h1>
          <p className="text-base leading-relaxed text-[#A5B1C4] md:text-lg">
            Turnos, pedidos, stock, servidores e inteligencia artificial aplicada a la gestión de consultorios,
            inmobiliarias y distribuidoras.
          </p>
        </header>

        {/* FILTRO POR TEMA */}
        <nav aria-label="Filtrar por tema" className="mb-10 flex flex-wrap justify-center gap-2">
          <Link
            href="/blog"
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              !active
                ? 'border-[#7C9BFF]/60 bg-[#1F4FFF]/15 text-[#7C9BFF]'
                : 'border-[#243049] bg-[#121B2A] text-[#A5B1C4] hover:border-[#7C9BFF]/40 hover:text-white'
            }`}
          >
            Todos
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              href={`/blog?cat=${encodeURIComponent(c)}`}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                active === c
                  ? 'border-[#7C9BFF]/60 bg-[#1F4FFF]/15 text-[#7C9BFF]'
                  : 'border-[#243049] bg-[#121B2A] text-[#A5B1C4] hover:border-[#7C9BFF]/40 hover:text-white'
              }`}
            >
              {c}
            </Link>
          ))}
        </nav>

        {!featured && (
          <p className="py-16 text-center text-[#8593A8]">Todavía no hay artículos en este tema.</p>
        )}

        {/* DESTACADO */}
        {featured && (
          <Link href={`/blog/${featured.slug}`} className="group mb-8 block">
            <article className="grid overflow-hidden rounded-2xl border border-[#243049] bg-[#121B2A] transition-all duration-300 hover:border-[#7C9BFF]/50 hover:shadow-lg hover:shadow-[#1F4FFF]/5 md:grid-cols-2">
              <div className="relative h-56 md:h-full md:min-h-[300px]">
                <PostCover
                  post={featured}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-10">
                <span className="mb-3 text-xs font-medium uppercase tracking-wider text-[#7C9BFF]">
                  {featured.category}
                </span>
                <h2 className="mb-3 text-2xl font-bold leading-tight text-white transition-colors group-hover:text-[#7C9BFF] md:text-3xl [font-family:var(--font-playfair)]">
                  {featured.title}
                </h2>
                <p className="mb-5 leading-relaxed text-[#A5B1C4]">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-[#8593A8]">
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} /> {featured.readTime}
                  </span>
                  <span>{formatDate(featured.updatedAt ?? featured.publishedAt)}</span>
                  <span className="ml-auto flex items-center gap-1 text-sm font-medium text-[#7C9BFF] transition-all group-hover:gap-2">
                    Leer <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </article>
          </Link>
        )}

        {/* GRILLA */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => {
              const Icon = CATEGORY_META[post.category].icon;
              return (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group block h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#243049] bg-[#121B2A] transition-all duration-300 hover:-translate-y-1 hover:border-[#7C9BFF]/50 hover:shadow-lg hover:shadow-[#1F4FFF]/5">
                    <div className="relative h-44 w-full overflow-hidden">
                      <PostCover
                        post={post}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121B2A] via-transparent to-transparent opacity-60" />
                      <div className="absolute left-3 top-3">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#243049] bg-[#0B111B]/80 px-2.5 py-1.5 text-xs font-medium text-[#7C9BFF] backdrop-blur-sm">
                          <Icon size={14} />
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-grow flex-col p-5">
                      <h2 className="mb-2 line-clamp-3 text-lg font-semibold text-[#E8EDF5] transition-colors group-hover:text-[#7C9BFF] [font-family:var(--font-playfair)]">
                        {post.title}
                      </h2>
                      <p className="mb-4 line-clamp-3 flex-grow text-sm leading-relaxed text-[#A5B1C4]">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between border-t border-[#243049] pt-4">
                        <span className="flex items-center gap-1.5 text-xs text-[#8593A8]">
                          <Clock size={14} />
                          {post.readTime}
                        </span>
                        <span className="flex items-center gap-1 text-sm font-medium text-[#7C9BFF] transition-all group-hover:gap-2">
                          Leer artículo <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        )}

        {/* SOLUCIONES POR RUBRO */}
        <section className="mt-20 md:mt-24" aria-labelledby="rubros-title">
          <h2
            id="rubros-title"
            className="mb-2 text-center text-2xl font-bold text-white md:text-3xl [font-family:var(--font-playfair)]"
          >
            Sistemas para tu rubro
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-center text-[#A5B1C4]">
            Soluciones pensadas para la operación diaria de cada tipo de negocio.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {rubros.map((r) => {
              const Icon = rubroIcons[r.icon];
              return (
                <Link
                  key={r.slug}
                  href={`/sistemas/${r.slug}`}
                  className="group rounded-xl border border-[#243049] bg-[#121B2A] p-6 transition-all hover:-translate-y-1 hover:border-[#7C9BFF]/50"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#1F4FFF]/15 text-[#7C9BFF]">
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-2 font-semibold text-white">{r.name}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-[#A5B1C4]">{r.subheadline}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-[#7C9BFF] transition-all group-hover:gap-2">
                    Ver más <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="mt-20 md:mt-24">
          <ContactCTA />
        </div>
      </div>
    </main>
  );
}
