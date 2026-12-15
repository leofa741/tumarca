// components/blog/categories.ts
import {
  Stethoscope,
  Truck,
  Building2,
  Wrench,
  Server,
  Sparkles,
  Search,
  type LucideIcon,
} from 'lucide-react';
import type { Category } from '@/lib/posts';

export const CATEGORY_META: Record<Category, { icon: LucideIcon; gradient: string }> = {
  'Consultorios y salud': { icon: Stethoscope, gradient: 'from-[#0E3A5F] via-[#12304F] to-[#121B2A]' },
  'Distribuidoras y stock': { icon: Truck, gradient: 'from-[#2B2A5E] via-[#1C2447] to-[#121B2A]' },
  'Inmobiliarias': { icon: Building2, gradient: 'from-[#14405A] via-[#162D45] to-[#121B2A]' },
  'Sistemas a medida': { icon: Wrench, gradient: 'from-[#1F3A8A] via-[#1B2A5C] to-[#121B2A]' },
  'Infraestructura': { icon: Server, gradient: 'from-[#1E3A4C] via-[#17293B] to-[#121B2A]' },
  'Inteligencia Artificial': { icon: Sparkles, gradient: 'from-[#3B2A7A] via-[#27214F] to-[#121B2A]' },
  'SEO técnico': { icon: Search, gradient: 'from-[#1B4A4A] via-[#18323A] to-[#121B2A]' },
};
