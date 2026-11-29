import Image from 'next/image';
import Link from 'next/link';
import { Playfair_Display, Inter } from 'next/font/google';
import { BookOpen, PenTool, Zap, Target, ArrowRight, Clock } from 'lucide-react';
import type { Metadata } from 'next';

import posts from '@/lib/posts';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import NewsletterCTA from '@/components/NewsletterCTA';
import AplicacionesAMedida from '@/components/AplicacionesAMedida';
import ServicioSEO from '@/components/ServicioSEO';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Blog de Estrategia Digital y Desarrollo | TuMarca.ar',
  description:
    'Guías prácticas sobre desarrollo web, diseño, SEO y crecimiento digital para empresas que buscan escalar con tecnología.',
  openGraph: {
    title: 'Blog | TuMarca.ar - Estrategia Digital',
    description:
      'Recursos y consejos prácticos sobre branding, diseño web y marketing para transformar tu negocio.',
    images: [
      {
        url: 'https://www.tumarca.ar/marca-2-ar.png',
        width: 800,
        height: 600,
        alt: 'TuMarca.ar - Blog de Estrategia Digital',
      },
    ],
  },
};

function getIcon(category: string) {
  switch (category) {
    case 'Branding Estratégico': return <PenTool size={14} />;
    case 'Diseño Web': return <Zap size={14} />;
    case 'Marketing Digital': return <Target size={14} />;
    default: return <BookOpen size={14} />;
  }
}

export default function BlogPage() {

  


  return (
    <main className={`min-h-screen bg-[#0B111B] text-[#E8EDF5] overflow-x-hidden ${playfair.variable} ${inter.variable} [font-family:var(--font-inter)]`}>
      <VisitTracker pageName="blog" />
      
      {/* Fondo limpio: luz ambiental superior consistente con el resto del sitio */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#1F4FFF]/5 rounded-full blur-[120px]" />
      </div>

      {/* px-4 en móvil para evitar desbordamientos en pantallas muy estrechas, md:px-6 para desktop */}
      <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        
        {/* HERO: Directo al valor, sin frases de relleno */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white [font-family:var(--font-playfair)] mb-4 md:mb-5">
            Recursos y <span className="text-[#7C9BFF]">Estrategia Digital</span>
          </h1>
          <p className="text-base md:text-lg text-[#A5B1C4] leading-relaxed">
            Guías prácticas, tendencias y consejos sobre desarrollo web, diseño y crecimiento digital para escalar tu negocio con tecnología.
          </p>
        </div>

        {/* BLOG POSTS GRID: Diseño de tarjeta limpio y uniforme */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block h-full">
              <article className="group flex flex-col h-full rounded-xl border border-[#243049] bg-[#121B2A] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#7C9BFF]/50 hover:shadow-lg hover:shadow-[#1F4FFF]/5">
                
                {/* Imagen con Badge de Categoría */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121B2A] via-transparent to-transparent opacity-60" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0B111B]/80 backdrop-blur-sm border border-[#243049] px-2.5 py-1.5 text-xs font-medium text-[#7C9BFF]">
                      {getIcon(post.category)}
                      {post.category}
                    </span>
                  </div>
                </div>
                
                {/* Contenido de la tarjeta */}
                <div className="flex flex-col flex-grow p-5">
                  <h2 className="text-lg font-semibold text-[#E8EDF5] group-hover:text-[#7C9BFF] transition-colors mb-2 line-clamp-2 [font-family:var(--font-playfair)]">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#A5B1C4] leading-relaxed mb-4 flex-grow line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  {/* Footer de la tarjeta */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#243049]">
                    <span className="flex items-center gap-1.5 text-xs text-[#8593A8]">
                      <Clock size={14} />
                      {post.readTime}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-medium text-[#7C9BFF] group-hover:gap-2 transition-all">
                      Leer artículo <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* SECCIONES INFERIORES: Espaciado limpio */}
        <div className="mt-20 md:mt-24 space-y-20 md:space-y-24">
          <NewsletterCTA />
          <ServicioSEO />
          <AplicacionesAMedida />
        </div>

      </div>
    </main>
  );
}