import Link from 'next/link';
import { IBM_Plex_Sans, Inter } from 'next/font/google';
import { ArrowRight, ArrowUpRight, Clock, Stethoscope, Building2, Truck } from 'lucide-react';
import type { Metadata } from 'next';

import posts, { CATEGORIES } from '@/lib/posts';
import { rubros } from '@/lib/rubros';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import ContactCTA from '@/components/ContactCTA';
import PostCover from '@/components/blog/PostCover';
import { CATEGORY_META } from '@/components/blog/categories';
import { ScrollToFilter } from '@/components/ScrollToFilter';

const display = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-display' });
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

const rubroStyles = [
  'bg-[#C6F24E] text-[#070B12]',
  'bg-[#1F4FFF] text-white',
  'bg-[#E8EDF5] text-[#070B12]',
];

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

const chip = (on: boolean) =>
  `rounded-full border px-5 py-2 text-sm font-medium transition-all ${
    on
      ? 'border-[#C6F24E] bg-[#C6F24E] text-[#070B12] shadow-[4px_4px_0_#1F4FFF]'
      : 'border-white/15 bg-white/[0.03] text-[#A5B1C4] hover:border-[#C6F24E]/50 hover:text-white'
  }`;

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const active = CATEGORIES.find((c) => c === cat);
  const list = active ? posts.filter((p) => p.category === active) : posts;
  const [featured, ...rest] = list;

  return (
    <main
      className={`relative isolate min-h-screen overflow-x-hidden bg-[#070B12] text-[#E8EDF5] ${display.variable} ${inter.variable} [font-family:var(--font-inter)]`}
    >
      <VisitTracker pageName="blog" />
      
      {/* Componente que maneja el scroll suave al cambiar el filtro */}
      <ScrollToFilter />

      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-[550px] w-[550px] rounded-full bg-[#1F4FFF]/25 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 md:px-6 md:pt-36">
        {/* HERO */}
        <header className="border-b border-white/15 pb-12 md:pb-16">
          <div className="mb-8 inline-block -rotate-2 border-2 border-[#C6F24E] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#C6F24E]">
            Blog
          </div>
          <h1 className="max-w-6xl text-4xl font-bold leading-[1] tracking-tighter text-white [font-family:var(--font-display)] md:text-6xl lg:text-7xl">
            Guías para ordenar tu operación con{' '}
            <span className="mt-2 inline-block -rotate-1 bg-[#C6F24E] px-4 py-1 text-[#070B12] shadow-[8px_8px_0_#1F4FFF]">
              sistemas a medida
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#A5B1C4]">
            Turnos, pedidos, stock, servidores e inteligencia artificial aplicada a la gestión de consultorios,
            inmobiliarias y distribuidoras.
          </p>
        </header>

        {/* FILTRO POR TEMA */}
        <nav aria-label="Filtrar por tema" className="flex flex-wrap gap-2 py-10">
          <Link href="/blog" aria-current={!active ? 'page' : undefined} className={chip(!active)}>
            Todos
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              href={`/blog?cat=${encodeURIComponent(c)}`}
              aria-current={active === c ? 'page' : undefined}
              className={chip(active === c)}
            >
              {c}
            </Link>
          ))}
        </nav>

        {/* CONTENEDOR DE RESULTADOS CON ID PARA EL SCROLL */}
        <div id="resultados-blog" className="scroll-mt-32 md:scroll-mt-40">
          {!featured && (
            <p className="py-16 text-center text-[#8593A8]">Todavía no hay artículos en este tema.</p>
          )}

          {/* DESTACADO */}
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="group mb-12 block">
              <article className="grid overflow-hidden rounded-[2rem] border-2 border-[#070B12] bg-[#1F4FFF] shadow-[10px_10px_0_#C6F24E] transition-all duration-300 hover:-translate-y-1 hover:shadow-[14px_14px_0_#C6F24E] lg:grid-cols-[1.15fr_0.85fr]">
                <div className="relative h-64 overflow-hidden lg:h-full lg:min-h-[440px]">
                  <PostCover
                    post={featured}
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between gap-10 p-7 md:p-10">
                  <span className="w-fit rounded-full bg-[#070B12] px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-[#C6F24E]">
                    {featured.category}
                  </span>
                  <div>
                    <h2 className="text-3xl font-bold leading-[1.05] tracking-tight text-white [font-family:var(--font-display)] md:text-4xl">
                      {featured.title}
                    </h2>
                    <p className="mt-5 leading-relaxed text-white/80">{featured.excerpt}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-white/75">
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} /> {featured.readTime}
                    </span>
                    <span>{formatDate(featured.updatedAt ?? featured.publishedAt)}</span>
                    <span className="ml-auto flex items-center gap-2 rounded-full bg-[#C6F24E] px-5 py-2.5 text-sm font-bold text-[#070B12]">
                      Leer <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          )}

          {/* GRILLA */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, i) => {
                const Icon = CATEGORY_META[post.category].icon;
                return (
                  <Link key={post.id} href={`/blog/${post.slug}`} className="group block h-full">
                    <article className="flex h-full flex-col">
                      <div className="relative h-52 w-full overflow-hidden rounded-3xl border border-white/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[8px_8px_0_#C6F24E]">
                        <PostCover
                          post={post}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#070B12]/85 px-3 py-1.5 text-xs font-medium text-[#C6F24E] backdrop-blur-sm">
                          <Icon size={14} />
                          {post.category}
                        </span>
                      </div>
                      <div className="flex flex-grow flex-col pt-5">
                        <div className="mb-3 flex items-center gap-3 font-mono text-xs text-[#8593A8]">
                          <span className="text-[#C6F24E]">{String(i + 2).padStart(2, '0')}</span>
                          <span className="h-px flex-1 bg-white/15" />
                          <span className="flex items-center gap-1.5">
                            <Clock size={13} /> {post.readTime}
                          </span>
                        </div>
                        <h2 className="line-clamp-3 text-xl font-bold leading-snug tracking-tight text-white transition-colors [font-family:var(--font-display)] group-hover:text-[#C6F24E]">
                          {post.title}
                        </h2>
                        <p className="mb-5 mt-3 line-clamp-3 flex-grow text-sm leading-relaxed text-[#A5B1C4]">
                          {post.excerpt}
                        </p>
                        <span className="flex items-center gap-1 text-sm font-semibold text-[#C6F24E]">
                          Leer artículo
                          <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45" />
                        </span>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* SOLUCIONES POR RUBRO */}
        <section className="mt-28" aria-labelledby="rubros-title">
          <h2
            id="rubros-title"
            className="text-4xl font-bold tracking-tighter text-white [font-family:var(--font-display)] md:text-6xl"
          >
            Sistemas para tu rubro
          </h2>
          <p className="mb-12 mt-4 max-w-xl text-lg text-[#A5B1C4]">
            Soluciones pensadas para la operación diaria de cada tipo de negocio.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {rubros.map((r, i) => {
              const Icon = rubroIcons[r.icon];
              return (
                <Link
                  key={r.slug}
                  href={`/sistemas/${r.slug}`}
                  className={`${rubroStyles[i % rubroStyles.length]} group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[2rem] p-7 transition-transform duration-300 hover:-translate-y-1 hover:-rotate-1`}
                >
                  <Icon aria-hidden size={210} strokeWidth={1} className="absolute -right-12 -top-10 opacity-10 transition-transform duration-500 group-hover:-rotate-12" />
                  <Icon size={34} className="relative" />
                  <div className="relative mt-10">
                    <h3 className="text-2xl font-bold tracking-tight [font-family:var(--font-display)]">{r.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed opacity-80">{r.subheadline}</p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold">
                      Ver más <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="mt-28">
          <ContactCTA />
        </div>
      </div>
    </main>
  );
}