'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export function ScrollToFilter() {
  const searchParams = useSearchParams();

  useEffect(() => {
    // Buscamos el contenedor de los artículos/filtros por su ID
    const target = document.getElementById('resultados-blog');
    
    if (target) {
      target.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start', // 'start' lo alinea arriba, 'center' lo centra en pantalla
      });
    }
  }, [searchParams.get('cat')]); // Se ejecuta cada vez que cambia el filtro "cat"

  return null;
}