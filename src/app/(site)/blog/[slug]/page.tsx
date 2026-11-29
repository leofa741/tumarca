import { notFound } from 'next/navigation';
import { Playfair_Display, Inter } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import posts from '@/lib/posts';
import { ArrowLeft, Clock, Calendar, Share2 } from 'lucide-react';
import type { Metadata } from 'next';
import NewsletterCTA from '@/components/NewsletterCTA';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import BlogPostTracker from '@/app/(marketing)/components/BlogPostTracker';
import ShareButton from '@/app/(site)/blog/[slug]/ShareButton';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const post = posts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return { title: 'Artículo no encontrado | TuMarca.ar' };
  }

  return {
    title: `${post.title} | TuMarca.ar`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const post = posts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <BlogPostTracker slug={resolvedParams.slug} title={post.title}>
      <main className={`min-h-screen bg-[#0B111B] text-[#E8EDF5] overflow-x-hidden ${playfair.variable} ${inter.variable} [font-family:var(--font-inter)]`}>
        
        {/* Fondo limpio: luz ambiental superior consistente */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#1F4FFF]/5 rounded-full blur-[120px]" />
        </div>

        <article className="relative mx-auto max-w-3xl px-6 py-20 md:py-28">
          <VisitTracker pageName={`blog-post-${resolvedParams.slug}`} />

          {/* Botón Volver: Sutil y funcional */}
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#8593A8] hover:text-[#7C9BFF] transition-colors mb-12"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#243049] bg-[#121B2A] transition-colors group-hover:border-[#7C9BFF]/50 group-hover:bg-[#1F4FFF]/10">
              <ArrowLeft size={16} />
            </div>
            Volver al blog
          </Link>

          {/* Header del Artículo */}
          <header className="mb-10 text-center">
            <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243049] bg-[#121B2A] px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#7C9BFF]">
                {post.category}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[#8593A8]">
                <Clock size={14} />
                {post.readTime}
                <span className="mx-1">•</span>
                <Calendar size={14} />
                {new Date(post.publishedAt).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
            
            <h1 className={`text-3xl font-bold leading-[1.15] tracking-tight text-white [font-family:var(--font-playfair)] md:text-5xl`}>
              {post.title}
            </h1>
          </header>

          {/* Imagen Destacada */}
          <div className="relative mb-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#243049] bg-[#121B2A]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 60vw"
              priority
            />
          </div>

          {/* Contenido del Artículo: Tipografía optimizada para lectura prolongada */}
          <div
            className="prose prose-invert prose-lg max-w-none
              prose-headings:font-bold prose-headings:text-white prose-headings:mt-10 prose-headings:mb-4 prose-headings:[font-family:var(--font-playfair)]
              prose-p:text-[#CBD5E3] prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-[#7C9BFF] prose-a:no-underline hover:prose-a:text-[#3B63FF] hover:prose-a:underline prose-a:transition-colors
              prose-strong:text-[#E8EDF5] prose-strong:font-semibold
              prose-blockquote:border-l-4 prose-blockquote:border-[#1F4FFF] prose-blockquote:bg-[#121B2A] prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:text-[#A5B1C4] prose-blockquote:italic
              prose-code:bg-[#121B2A] prose-code:text-[#7C9BFF] prose-code:border prose-code:border-[#243049] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-[''] prose-code:after:content-['']
              prose-pre:bg-[#121B2A] prose-pre:border prose-pre:border-[#243049] prose-pre:rounded-xl prose-pre:p-4"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Barra de Acciones / Compartir */}
          <div className="mt-12 flex items-center justify-between border-t border-[#243049] pt-8">
            <span className="text-sm text-[#8593A8]">¿Te resultó útil este artículo?</span>
            <ShareButton title={post.title} />
          </div>

          {/* Newsletter CTA: Estilo tarjeta limpia */}
          <div className="mt-16">
            <div className="rounded-2xl border border-[#243049] bg-[#121B2A] p-8 text-center md:p-12">
              <Share2 className="mx-auto mb-4 text-[#7C9BFF]" size={32} />
              <h3 className={`text-2xl font-bold text-white [font-family:var(--font-playfair)] md:text-3xl mb-3`}>
                ¿Te sirvió este contenido?
              </h3>
              <p className="mx-auto mb-8 max-w-md text-[#A5B1C4]">
                Suscríbete y recibe cada semana estrategias prácticas de desarrollo y marketing digital, directo a tu bandeja de entrada.
              </p>
              <div className="mx-auto max-w-md">
                <NewsletterCTA />
              </div>
            </div>
          </div>

        </article>
      </main>
    </BlogPostTracker>
  );
}