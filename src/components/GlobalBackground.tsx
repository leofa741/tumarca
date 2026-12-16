// components/GlobalBackground.tsx
'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function GlobalBackground() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; duration: number; delay: number }>>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setParticles(
      Array.from({ length: 65 }, (_, i) => ({ // Generar 65 partículas
        id: i,
        x: Math.random() * 100, // Posición horizontal aleatoria
        y: Math.random() * 100, // Posición vertical aleatoria
        duration: Math.random() * 15 + 10, // Duración aleatoria entre 10 y 25 segundos
        delay: Math.random() * 5 // Retraso aleatorio
      }))
    );
  }, []);

  if (!isClient) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Gradiente base corporativo sutil */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#131D33]/40 via-[#0B111B] to-[#0B111B]" />
      
      {/* Partículas flotantes */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 bg-[#7C9BFF]/30 rounded-full"
          style={{ left: `${p.x}%`, top: `${p.y}%`, willChange: "transform, opacity" }}
          initial={{ opacity: 0, y: 0 }}
          animate={{ y: [0, -80, -160], opacity: [0, 0.5, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "linear" }}
        />
      ))}
    </div>
  );
}