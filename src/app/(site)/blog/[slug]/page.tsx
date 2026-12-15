// app/(site)/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { Playfair_Display, Inter } from 'next/font/google';
import Link from 'next/link';
import posts, { getPost } from '@/lib/posts';
import { SITE } from '@/lib/site';
import { ArrowLeft, ArrowRight, Clock, Calendar } from 'lucide-react';
import type { Metadata } from 'next';


import PostCover from '@/components/blog/PostCover';
import BlogPostTracker from '@/app/(marketing)/components/BlogPostTracker';
import ShareButton from '@/app/(site)/blog/[slug]/ShareButton';
import TrackedArticle from './TrackedArticle';
import ContactCTA from '@/components/ContactCTA';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-playfair' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Artículo no encontrado | TuMarca.ar' };

  const url = `${SITE.url}/blog/${post.slug}`;
  const image = post.image ? `${SITE.url}${post.image}` : `${SITE.url}/marca-2-ar.png`;

  return {
    title: `${post.title} | TuMarca.ar`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.excerpt,
      images: [image],
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
    },
  };
}

// Se usa UTC para que "2026-12-15" no se muestre como el 14 en Argentina (UTC-3).
const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = [
    ...posts.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    image: post.image ? `${SITE.url}${post.image}` : undefined,
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
    publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
  };

  return (
    <BlogPostTracker slug={slug} title={post.title}>
      <main
        className={`min-h-screen overflow-x-hidden bg-[#0B111B] text-[#E8EDF5] ${playfair.variable} ${inter.variable} [font-family:var(--font-inter)]`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <div className="pointer-events-none fixed inset-0">
          <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[#1F4FFF]/5 blur-[120px]" />
        </div>

        <TrackedArticle slug={slug} title={post.title}>
          <Link
            href="/blog"
            className="group mb-12 inline-flex items-center gap-2 text-sm font-medium text-[#8593A8] transition-colors hover:text-[#7C9BFF]"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#243049] bg-[#121B2A] transition-colors group-hover:border-[#7C9BFF]/50 group-hover:bg-[#1F4FFF]/10">
              <ArrowLeft size={16} />
            </div>
            Volver al blog
          </Link>

          <header className="mb-10 text-center">
            <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/blog?cat=${encodeURIComponent(post.category)}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#243049] bg-[#121B2A] px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#7C9BFF] transition-colors hover:border-[#7C9BFF]/50"
              >
                {post.category}
              </Link>
              <span className="flex items-center gap-1.5 text-xs text-[#8593A8]">
                <Clock size={14} />
                {post.readTime}
                <span className="mx-1">•</span>
                <Calendar size={14} />
                {post.updatedAt ? `Actualizado el ${formatDate(post.updatedAt)}` : formatDate(post.publishedAt)}
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-white md:text-5xl [font-family:var(--font-playfair)]">
              {post.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#A5B1C4]">{post.excerpt}</p>
          </header>

          <div className="relative mb-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#243049] bg-[#121B2A]">
            <PostCover post={post} priority sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 60vw" />
          </div>

          <div
            className="prose prose-invert prose-lg max-w-none
              prose-headings:font-bold prose-headings:text-white prose-headings:mt-10 prose-headings:mb-4 prose-headings:[font-family:var(--font-playfair)]
              prose-h3:text-xl prose-h3:mt-7
              prose-p:text-[#CBD5E3] prose-p:leading-relaxed prose-p:mb-6
              prose-li:text-[#CBD5E3] prose-li:marker:text-[#7C9BFF]
              prose-a:text-[#7C9BFF] prose-a:no-underline hover:prose-a:text-[#3B63FF] hover:prose-a:underline prose-a:transition-colors
              prose-strong:text-[#E8EDF5] prose-strong:font-semibold
              prose-blockquote:border-l-4 prose-blockquote:border-[#1F4FFF] prose-blockquote:bg-[#121B2A] prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:text-[#A5B1C4] prose-blockquote:italic
              prose-table:text-sm prose-th:text-white prose-th:text-left prose-th:bg-[#121B2A] prose-td:text-[#CBD5E3] prose-th:px-4 prose-td:px-4 prose-th:py-3 prose-td:py-3 prose-tr:border-[#243049]
              prose-code:bg-[#121B2A] prose-code:text-[#7C9BFF] prose-code:border prose-code:border-[#243049] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-[''] prose-code:after:content-['']"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-12 flex items-center justify-between border-t border-[#243049] pt-8">
            <span className="text-sm text-[#8593A8]">¿Te resultó útil? Compartilo con quien lo necesite.</span>
            <ShareButton title={post.title} />
          </div>

          <div className="mt-14">
            <ContactCTA topic={post.ctaTopic} />
          </div>

          {related.length > 0 && (
            <section className="mt-16" aria-labelledby="related-title">
              <h2 id="related-title" className="mb-6 text-xl font-bold text-white [font-family:var(--font-playfair)]">
                Seguí leyendo
              </h2>
              <div className="grid gap-4 md:grid-cols-3">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    href={`/blog/${p.slug}`}
                    className="group flex flex-col rounded-xl border border-[#243049] bg-[#121B2A] p-5 transition-all hover:-translate-y-1 hover:border-[#7C9BFF]/50"
                  >
                    <span className="mb-2 text-xs font-medium uppercase tracking-wider text-[#7C9BFF]">{p.category}</span>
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
        </TrackedArticle>
      </main>
    </BlogPostTracker>
  );
}
