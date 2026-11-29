'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { MessageCircle, X, Menu } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  
  // Scroll suave para el fondo del header
  const { scrollY } = useScroll();
  const headerBg = useTransform(scrollY, [0, 80], ['rgba(11, 17, 27, 0.7)', 'rgba(11, 17, 27, 0.95)']);
  const headerBorder = useTransform(scrollY, [0, 80], ['rgba(36, 48, 73, 0)', 'rgba(36, 48, 73, 1)']);

  // Cerrar menú al cambiar de ruta
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevenir scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [menuOpen]);

  const navLinks = [
    { href: '/', label: 'Inicio' },  
    { href: '/desarrollo-web', label: 'Desarrollo Web' },
    { href: '/sistema-de-control-de-acceso-para-turismo', label: 'Turismo' },
    { href: '/machine-learning', label: 'Machine Learning' },  
    { href: '/about', label: 'Nosotros' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contacto' },
  ];

  return (
    <>
      {/* Barra de progreso de scroll: Sutil y profesional (Azul de la marca) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-[#1F4FFF] z-[60] origin-left"
        style={{ scaleX: useTransform(scrollY, [0, 1000], [0, 1]) }}
      />

      {/* Header Principal */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ 
          backgroundColor: headerBg,
          borderBottomColor: headerBorder,
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)'
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 h-20">

          {/* Logo: Limpio y sin efectos exagerados */}
          <Link href="/" className="relative z-10 flex items-center gap-3 group">
            <Image
              src="/marca-2-ar-removebg.png"
              width={45}
              height={45}
              priority
              alt="TuMarca.AR Logo"
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-lg font-bold tracking-tight text-[#E8EDF5] hidden sm:block [font-family:var(--font-display)]">
              TuMarca<span className="text-[#7C9BFF]">.ar</span>
            </span>
          </Link>

          {/* Navegación Desktop: Minimalista y legible */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'text-[#E8EDF5] bg-[#121B2A]' 
                      : 'text-[#A5B1C4] hover:text-[#E8EDF5] hover:bg-[#121B2A]/50'
                  }`}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1F4FFF]"
                    />
                  )}
                </Link>
              );
            })}

            {/* Botón WhatsApp Desktop: Profesional, sin destellos ni pulsaciones exageradas */}
            <Link
              href="https://wa.me/5491141461312?text=Hola,%20me%20gustaría%20consultar%20por%20sus%20servicios."
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 inline-flex items-center gap-2 rounded-lg bg-[#1F4FFF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3B63FF]"
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </Link>
          </nav>

          {/* Botón Menú Móvil */}
          <button
            className="lg:hidden relative z-10 rounded-lg p-2 text-[#A5B1C4] transition-colors hover:bg-[#121B2A] hover:text-[#E8EDF5]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            <AnimatePresence mode="wait">
              {menuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* Menú Móvil: Pantalla completa, limpio y funcional */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop oscuro con blur */}
            <motion.div
              className="absolute inset-0 bg-[#0B111B]/95 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Contenido del menú */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative flex h-full w-full flex-col px-6 pt-24 pb-8"
            >
              <nav className="flex flex-1 flex-col justify-center space-y-2">
                {navLinks.map(({ href, label }, index) => {
                  const isActive = pathname === href;
                  return (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className={`block py-4 text-2xl font-semibold tracking-tight transition-colors ${
                          isActive ? 'text-[#1F4FFF]' : 'text-[#A5B1C4] hover:text-[#E8EDF5]'
                        }`}
                      >
                        {label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Botón WhatsApp Móvil */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-auto pt-6 border-t border-[#243049]"
              >
                <Link
                  href="https://wa.me/5491141461312?text=Hola,%20me%20gustaría%20consultar%20por%20sus%20servicios."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1F4FFF] py-4 text-base font-semibold text-white transition-colors hover:bg-[#3B63FF]"
                >
                  <MessageCircle size={20} />
                  <span>Chatear por WhatsApp</span>
                </Link>
                
                <p className="mt-4 text-center text-xs text-[#8593A8]">
                  © {new Date().getFullYear()} TuMarca.ar. Todos los derechos reservados.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}