// components/blog/PostCover.tsx
import Image from 'next/image';
import type { Post } from '@/lib/posts';
import { CATEGORY_META } from './categories';

interface Props {
  post: Post;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** Usa la imagen del post si existe; si no, una portada generada con el ícono de la categoría. */
export default function PostCover({ post, sizes, priority, className = '' }: Props) {
  if (post.image) {
    return (
      <Image
        src={post.image}
        alt={post.title}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }

  const { icon: Icon, gradient } = CATEGORY_META[post.category];
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${gradient} ${className}`}
    >
      <Icon className="h-16 w-16 text-[#7C9BFF]/40" strokeWidth={1.25} />
    </div>
  );
}
