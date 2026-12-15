// lib/rubros.ts
// Una landing por rubro: /sistemas/consultorios, /sistemas/inmobiliarias, /sistemas/distribuidoras

export type RubroIcon = 'stethoscope' | 'building' | 'truck';

export interface Rubro {
  slug: string;
  name: string;
  icon: RubroIcon;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  subheadline: string;
  pains: string[];
  modules: { title: string; text: string }[];
  built: string; // lo que ya desarrollaste (solo hechos)
  postSlugs: string[];
  waTopic: string;
}

export const rubros: Rubro[] = [
  {
    slug: 'consultorios',
    name: 'Consultorios',
    icon: 'stethoscope',
    seoTitle: 'Sistema de turnos y gestión para consultorios',
    seoDescription:
      'Sistema web a medida para consultorios: reserva de turnos online, agenda por profesional y administración interna. Desarrollo, servidor y mantenimiento.',
    headline: 'Sistema de turnos y administración para consultorios',
    subheadline:
      'Que los pacientes reserven solos, que la agenda se ordene sola y que toda la gestión interna viva en un único lugar.',
    pains: [
      'Perdés tiempo dando y moviendo turnos por WhatsApp o teléfono.',
      'Los pacientes faltan sin avisar y el horario queda vacío.',
      'Con más de un profesional, la agenda se vuelve difícil de coordinar.',
      'La información de cada paciente está repartida en cuadernos, planillas y chats.',
    ],
    modules: [
      { title: 'Reserva online de turnos', text: 'El paciente elige profesional, día y horario disponible desde el celular.' },
      { title: 'Agenda por profesional y sala', text: 'Horarios, bloqueos, feriados y duraciones distintas según la prestación.' },
      { title: 'Recordatorios y confirmación', text: 'Menos ausencias con avisos antes del turno y cancelación simple.' },
      { title: 'Administración interna', text: 'Pacientes, historial de atención, pagos y tareas del consultorio ordenados.' },
      { title: 'Roles y permisos', text: 'Cada persona del equipo ve solo lo que le corresponde.' },
      { title: 'Reportes', text: 'Turnos dados, cancelados y ausentes, y demanda por profesional.' },
    ],
    built: 'Desarrollé un sistema de reserva de turnos y administración interna para consultorios kinesiológicos.',
    postSlugs: ['sistema-de-turnos-para-consultorios', 'cuanto-cuesta-un-sistema-a-medida', 'servidor-backups-sistema-en-produccion'],
    waTopic: 'un sistema de turnos para mi consultorio',
  },
  {
    slug: 'inmobiliarias',
    name: 'Inmobiliarias',
    icon: 'building',
    seoTitle: 'Sistema web a medida para inmobiliarias',
    seoDescription:
      'Sistema para inmobiliarias: propiedades, sitio público con buscador, consultas con seguimiento y agenda de visitas. Desarrollo, servidor y mantenimiento.',
    headline: 'Sistema para inmobiliarias: propiedades, consultas y seguimiento',
    subheadline:
      'Tu cartera de propiedades, tu sitio web y el seguimiento de cada consulta conectados, sin planillas sueltas.',
    pains: [
      'Las propiedades están cargadas en varios lugares y los datos no coinciden.',
      'Las consultas llegan por distintos canales y algunas se pierden sin respuesta.',
      'No hay un registro claro de quién consultó qué y en qué estado quedó.',
      'Tu sitio no refleja la cartera real ni aparece cuando te buscan.',
    ],
    modules: [
      { title: 'Cartera de propiedades', text: 'Fichas completas con fotos, características, estado y responsable.' },
      { title: 'Sitio público con buscador', text: 'Filtros por zona, tipo y precio, pensado para aparecer en Google.' },
      { title: 'Consultas con seguimiento', text: 'Cada interesado queda registrado con su historial y próximo paso.' },
      { title: 'Agenda de visitas', text: 'Coordinación de visitas por asesor y propiedad.' },
      { title: 'Panel interno', text: 'Usuarios con roles, y vista clara de la actividad del equipo.' },
      { title: 'Reportes', text: 'Consultas por propiedad, por canal y por asesor.' },
    ],
    built: 'Desarrollé sistemas para inmobiliarias.',
    postSlugs: ['sistema-para-inmobiliarias', 'como-aparecer-en-google', 'cuanto-cuesta-un-sistema-a-medida'],
    waTopic: 'un sistema para mi inmobiliaria',
  },
  {
    slug: 'distribuidoras',
    name: 'Distribuidoras',
    icon: 'truck',
    seoTitle: 'E-commerce B2B y sistema de stock para distribuidoras',
    seoDescription:
      'Sistema para distribuidoras mayoristas: e-commerce, presupuestos, pedidos, control y auditoría de stock. Desarrollo, servidor y mantenimiento.',
    headline: 'E-commerce, pedidos y stock para distribuidoras mayoristas',
    subheadline:
      'De los pedidos por WhatsApp y las planillas a un sistema que une tienda online, presupuestos, pedidos, stock y auditoría.',
    pains: [
      'Los pedidos llegan por WhatsApp y hay que cargarlos a mano.',
      'El stock del sistema no coincide con el del depósito.',
      'Armar presupuestos lleva tiempo y cada uno se hace distinto.',
      'No hay trazabilidad: nadie sabe quién movió qué, ni cuándo.',
    ],
    modules: [
      { title: 'E-commerce para clientes', text: 'Catálogo, carrito y pedidos online para tus compradores mayoristas.' },
      { title: 'Presupuestos', text: 'Se arman rápido, con precios consistentes, y pasan a pedido con un clic.' },
      { title: 'Gestión de pedidos', text: 'Estados claros del pedido, de la recepción a la entrega.' },
      { title: 'Control de stock', text: 'Ingresos, egresos y ajustes con registro de usuario y motivo.' },
      { title: 'Auditoría de stock', text: 'Conteos y detección de diferencias entre sistema y depósito.' },
      { title: 'Panel de administración', text: 'Productos, precios, clientes y reportes en un solo lugar.' },
    ],
    built:
      'Desarrollé el sistema completo de una distribuidora mayorista de alimentos: e-commerce, presupuestos, pedidos, gestión y auditoría de stock.',
    postSlugs: ['sistema-de-stock-para-distribuidoras', 'ecommerce-b2b-para-distribuidoras', 'sistema-a-medida-vs-software-enlatado'],
    waTopic: 'un sistema de pedidos y stock para mi distribuidora',
  },
];

export const getRubro = (slug: string) => rubros.find((r) => r.slug === slug);
