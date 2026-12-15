// Pegá esto dentro de tu next.config.js (o .mjs), en la clave `redirects`.
// Evita que se rompan los links viejos de los artículos que se retiraron o se reemplazaron.

const redirects = async () => [
  { source: '/blog/optimizar-web-conversion',    destination: '/blog/como-aparecer-en-google', permanent: true },
  { source: '/blog/por-que-tu-web-no-vende',     destination: '/blog/como-aparecer-en-google', permanent: true },
  { source: '/blog/tendencias-diseno-web-2025',  destination: '/blog/sistema-a-medida-vs-software-enlatado', permanent: true },
  { source: '/blog/machine-learning-retail-2025', destination: '/blog/sistema-de-stock-para-distribuidoras', permanent: true },
  { source: '/blog/marketing-emocional',         destination: '/blog', permanent: true },
  { source: '/blog/importancia-del-blog',        destination: '/blog', permanent: true },
  { source: '/blog/branding-memorable',          destination: '/blog', permanent: true },
];

// module.exports = { async redirects() { return redirects(); } };
module.exports = { redirects };

// Y en app/sitemap.ts, sumá estas URLs:
//   /sistemas/consultorios, /sistemas/inmobiliarias, /sistemas/distribuidoras
