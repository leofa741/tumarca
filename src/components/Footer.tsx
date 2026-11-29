'use client';

import React from 'react';
import Image from 'next/image';
import NewsletterForm from './NewsletterForm'; // Asegúrate de que la ruta sea correcta

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#243049] bg-[#0B111B] text-[#A5B1C4]">
      <div className="mx-auto max-w-6xl px-6 py-10">
        
        {/* Fila 1: Newsletter Compacto */}
        <div className="mb-8 flex flex-col items-center justify-between gap-6 border-b border-[#243049] pb-8 md:flex-row md:items-center">
          <div className="text-center md:text-left">
            <h5 className="text-base font-semibold text-[#E8EDF5]">
              Suscribite a nuestro Newsletter
            </h5>
            <p className="mt-1 text-sm text-[#8593A8]">
              Recibí novedades, tips de gestión y actualizaciones.
            </p>
          </div>
          
          {/* Contenedor limitado para que el formulario no se estire demasiado */}
          <div className="w-full max-w-sm">
            <NewsletterForm />
          </div>
        </div>

        {/* Fila 2: Logo, Copyright y Back to Top (Todo en una línea en desktop) */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          
          {/* Logo y Marca */}
          <div className="flex items-center gap-3">
            <a href="/" className="shrink-0">
              <Image
                src="/marca-2-ar-removebg.png"
                width={40}
                height={40}
                alt="TuMarca.Ar Logo"
                className="rounded-full object-cover opacity-80 transition-opacity hover:opacity-100"
                // Si tu imagen no es cuadrada, quitá 'rounded-full' y ajustá width/height
              />
            </a>
            <span className="text-sm font-semibold text-[#E8EDF5]">
              TuMarca.Ar
            </span>
          </div>

          {/* Copyright y Links */}
          <div className="flex flex-col items-center gap-3 text-sm md:flex-row md:gap-6">
            <p className="text-center md:text-left">
              © {currentYear} TuMarca.Ar. Todos los derechos reservados.
            </p>
            
            <div className="flex items-center gap-4">
              <a 
                href="https://www.tumarca.ar" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[#7C9BFF] transition-colors hover:text-[#3B63FF]"
              >
                Sitio Web
              </a>
              
              <span className="hidden text-[#243049] md:block">|</span>
              
              <a 
                href="#top" 
                onClick={scrollToTop}
                className="flex items-center gap-1.5 text-[#7C9BFF] transition-colors hover:text-[#3B63FF]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                </svg>
                Volver arriba
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;