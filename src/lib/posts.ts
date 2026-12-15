// lib/posts.ts
// El HTML de cada artículo usa etiquetas simples (h2, h3, p, ul, table...).
// El estilo lo da la clase "prose" de la página del artículo, no hace falta poner clases acá.

export const CATEGORIES = [
  'Consultorios y salud',
  'Distribuidoras y stock',
  'Inmobiliarias',
  'Sistemas a medida',
  'Infraestructura',
  'Inteligencia Artificial',
  'SEO técnico',
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Post {
  id: number;
  title: string;
  category: Category;
  excerpt: string;
  content: string;
  slug: string;
  image?: string; // si no hay imagen, se muestra una portada generada
  readTime: string; // se calcula solo
  publishedAt: string; // YYYY-MM-DD
  updatedAt?: string; // YYYY-MM-DD
  ctaTopic: string; // se usa para el mensaje de WhatsApp del CTA final
}

type RawPost = Omit<Post, 'readTime'>;

const readTimeFromHtml = (html: string) => {
  const words = html.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(2, Math.ceil(words / 200))} min`;
};

const rawPosts: RawPost[] = [
  // ───────────────────────── CONSULTORIOS ─────────────────────────
  {
    id: 11,
    title: 'Sistema de turnos para consultorios: qué debería incluir y cuándo conviene uno a medida',
    category: 'Consultorios y salud',
    excerpt:
      'Menos mensajes, menos ausencias y una agenda ordenada. Qué funciones importan de verdad, cómo cuidar los datos de tus pacientes y cuándo un sistema a medida vale la pena.',
    slug: 'sistema-de-turnos-para-consultorios',
    publishedAt: '2026-12-15',
    ctaTopic: 'un sistema de turnos para mi consultorio',
    content: `
<p>Si en tu consultorio los turnos se coordinan por WhatsApp, por teléfono y en una agenda de papel o una planilla, ya conocés el costo: turnos superpuestos, pacientes que faltan sin avisar, horas perdidas respondiendo mensajes y datos repartidos en varios lugares.</p>
<p>Un sistema de turnos bien armado resuelve eso. Esta guía explica qué debería hacer, cuándo conviene uno a medida y qué cuidar con los datos de tus pacientes.</p>

<h2>Señales de que ya necesitás un sistema</h2>
<ul>
  <li>Dedicás parte del día a dar o mover turnos por mensajes.</li>
  <li>Hay más de un profesional o más de una sala y la agenda se complica.</li>
  <li>Los pacientes faltan sin avisar y el horario queda vacío.</li>
  <li>No sabés cuántos turnos se dieron, cuántos se cancelaron ni qué profesional tiene más demanda.</li>
  <li>La información de cada paciente está en cuadernos, planillas y chats.</li>
</ul>

<h2>Qué debería incluir un buen sistema</h2>
<h3>Reserva online</h3>
<p>El paciente elige profesional, día y horario disponible desde el celular, sin esperar que alguien le conteste. Es lo que más tiempo le devuelve al consultorio.</p>
<h3>Agenda por profesional y sala</h3>
<p>Horarios de atención, bloqueos, feriados y duraciones distintas según la prestación. La agenda no debería permitir dos turnos en el mismo lugar y horario.</p>
<h3>Recordatorios y cancelación simple</h3>
<p>Un aviso antes del turno y una forma fácil de cancelar o reprogramar reducen las ausencias y liberan el horario para otro paciente.</p>
<h3>Administración interna</h3>
<p>Datos del paciente, historial de atención, pagos y tareas del equipo en un único lugar, con búsqueda rápida.</p>
<h3>Roles y permisos</h3>
<p>Recepción, profesionales y administración no necesitan ver lo mismo. Cada persona accede solo a lo que le corresponde.</p>
<h3>Reportes</h3>
<p>Turnos dados, cancelados y ausentes, ocupación por profesional y horarios con más demanda. Con eso se decide con datos y no con intuición.</p>

<h2>Sistema a medida o software ya hecho</h2>
<p>Un software ya hecho sirve cuando tu forma de trabajar es muy estándar. Un sistema a medida conviene cuando:</p>
<ul>
  <li>Tu consultorio tiene reglas propias (tipos de sesión, tratamientos con varias visitas, distintos profesionales con distintas condiciones).</li>
  <li>Querés que el sistema se vea y funcione como parte de tu marca.</li>
  <li>Necesitás conectar la reserva online con tu administración interna sin pagar un módulo extra por cada cosa.</li>
  <li>Querés crecer (más profesionales, más sedes) sin cambiar de herramienta.</li>
</ul>

<h2>Datos de pacientes: qué cuidar</h2>
<p>Los datos de salud son información delicada. En Argentina se consideran datos sensibles según la Ley 25.326 de Protección de Datos Personales. Un sistema responsable debería:</p>
<ul>
  <li>Limitar el acceso por roles y usar contraseñas seguras.</li>
  <li>Conectarse siempre por HTTPS.</li>
  <li>Hacer copias de seguridad y probar que se pueden restaurar.</li>
  <li>Alojarse en un servidor controlado, no en cualquier servicio sin gestión.</li>
</ul>
<p>Para las obligaciones legales específicas de tu consultorio, consultá con un abogado o con tu colegio profesional.</p>

<h2>Cómo se implementa</h2>
<ol>
  <li><strong>Relevamiento:</strong> cómo trabajás hoy, qué se repite, dónde se pierde tiempo.</li>
  <li><strong>Alcance por etapas:</strong> primero lo que más duele (por ejemplo, los turnos online) y después el resto.</li>
  <li><strong>Desarrollo y prueba con tu equipo:</strong> se ajusta con el uso real.</li>
  <li><strong>Puesta en marcha y mantenimiento:</strong> servidor, copias de seguridad y soporte.</li>
</ol>
<p>Este es el enfoque con el que desarrollé un sistema de reserva de turnos y administración interna para consultorios kinesiológicos. La lógica sirve para cualquier consultorio que trabaje con turnos.</p>
`,
  },

  // ───────────────────────── DISTRIBUIDORAS ─────────────────────────
  {
    id: 12,
    title: 'Control de stock para distribuidoras: de la planilla de Excel a un sistema con auditoría',
    category: 'Distribuidoras y stock',
    excerpt:
      'Por qué el stock del sistema no coincide con el del depósito, qué es una auditoría de stock y cómo se organiza el control en una distribuidora de alimentos.',
    slug: 'sistema-de-stock-para-distribuidoras',
    image: '/machinelearning.webp',
    publishedAt: '2026-12-15',
    ctaTopic: 'un sistema de stock para mi distribuidora',
    content: `
<p>En una distribuidora, el stock es dinero. Cuando lo que dice la planilla no coincide con lo que hay en el depósito, se venden productos que no están, se compran de más o se descubren faltantes demasiado tarde.</p>
<p>Esta guía explica por qué pasa, qué es una auditoría de stock y cómo se organiza un sistema para controlarlo.</p>

<h2>Por qué falla el control con planillas</h2>
<ul>
  <li>Cualquiera puede modificar un número sin dejar rastro.</li>
  <li>El stock y los pedidos viven en archivos distintos y se actualizan a mano.</li>
  <li>No hay forma de saber quién hizo un ajuste, cuándo ni por qué.</li>
  <li>Con varios depósitos o vendedores, las versiones se multiplican.</li>
</ul>

<h2>Qué es una auditoría de stock</h2>
<p>Es el proceso de comparar lo que dice el sistema con lo que realmente hay, detectar las diferencias y entender de dónde vienen. Para que funcione, el sistema tiene que registrar cada movimiento:</p>
<ul>
  <li><strong>Ingresos:</strong> compras, devoluciones de clientes.</li>
  <li><strong>Egresos:</strong> ventas, entregas, mermas.</li>
  <li><strong>Ajustes:</strong> siempre con motivo y con el usuario que los hizo.</li>
</ul>
<p>Con esa trazabilidad, un conteo físico deja de ser una discusión y pasa a ser un análisis: se ve la diferencia, el producto y el movimiento donde empezó.</p>

<h2>Funciones clave para una distribuidora de alimentos</h2>
<h3>Productos, lotes y vencimientos</h3>
<p>En alimentos importa qué lote es y cuándo vence. Un sistema puede sugerir que salga primero lo que vence antes, para reducir pérdidas.</p>
<h3>Uno o varios depósitos</h3>
<p>Stock por ubicación y traslados entre depósitos, con registro de cada movimiento.</p>
<h3>Alertas de stock mínimo</h3>
<p>Avisos cuando un producto baja de un umbral, para reponer a tiempo.</p>
<h3>Conteos periódicos</h3>
<p>Contar por partes (por ejemplo, una categoría por semana) y comparar contra el sistema, en lugar de parar todo el depósito una vez al año.</p>
<h3>Conexión con pedidos y presupuestos</h3>
<p>Cuando un pedido se confirma, el stock se descuenta solo. Así quien arma un presupuesto ve la disponibilidad real.</p>

<h2>Cómo empezar sin frenar la operación</h2>
<ol>
  <li>Ordenar el catálogo de productos y sus unidades de medida.</li>
  <li>Cargar el stock inicial con un conteo real.</li>
  <li>Registrar todos los movimientos en el sistema desde esa fecha.</li>
  <li>Hacer conteos parciales periódicos y revisar las diferencias.</li>
</ol>
<p>Es el enfoque que apliqué en el sistema de una distribuidora mayorista de alimentos, donde el control de stock y su auditoría se integran con los pedidos y los presupuestos.</p>
`,
  },
  {
    id: 13,
    title: 'De pedidos por WhatsApp a un e-commerce B2B para distribuidoras mayoristas',
    category: 'Distribuidoras y stock',
    excerpt:
      'Cómo pasar de cargar pedidos a mano a una tienda online para tus clientes mayoristas, con precios, presupuestos y stock conectados.',
    slug: 'ecommerce-b2b-para-distribuidoras',
    publishedAt: '2026-12-15',
    ctaTopic: 'un e-commerce para mi distribuidora',
    content: `
<p>Muchas distribuidoras reciben pedidos por WhatsApp, los pasan a una planilla y después los cargan en otro sistema. Es lento, propenso a errores y depende de que alguien esté disponible para tomarlos.</p>
<p>Un e-commerce B2B (para vender a comercios, no a consumidores finales) ordena ese circuito.</p>

<h2>En qué se diferencia de una tienda online común</h2>
<ul>
  <li><strong>Clientes registrados:</strong> solo compran quienes tienen cuenta, no cualquier visitante.</li>
  <li><strong>Precios por cliente o por lista:</strong> cada comprador ve el precio que le corresponde.</li>
  <li><strong>Compras por volumen:</strong> cantidades por caja o por bulto, y mínimos de compra.</li>
  <li><strong>Presupuestos:</strong> el cliente (o tu vendedor) arma una cotización antes de confirmar.</li>
  <li><strong>Stock real:</strong> la tienda muestra la disponibilidad del depósito.</li>
</ul>

<h2>El circuito, de punta a punta</h2>
<ol>
  <li>El cliente entra a su cuenta y ve el catálogo con sus precios.</li>
  <li>Arma el pedido o solicita un presupuesto.</li>
  <li>El presupuesto se aprueba y se convierte en pedido con un clic.</li>
  <li>El stock se descuenta y el equipo ve el pedido en el panel.</li>
  <li>El pedido pasa por estados (recibido, preparado, entregado) que el cliente puede consultar.</li>
</ol>

<h2>Qué gana tu negocio</h2>
<ul>
  <li>Menos horas cargando pedidos a mano y menos errores de tipeo.</li>
  <li>Clientes que pueden pedir a cualquier hora, sin esperar respuesta.</li>
  <li>Información ordenada: qué se vende, a quién y con qué frecuencia.</li>
  <li>Un único lugar donde pedidos, presupuestos y stock están conectados.</li>
</ul>

<h2>Qué conviene definir antes de empezar</h2>
<ul>
  <li>Cómo se manejan las listas de precios y los descuentos.</li>
  <li>Quién puede aprobar presupuestos y cambiar estados.</li>
  <li>Cómo se resuelven los pagos y la facturación (según cómo trabajes hoy).</li>
  <li>Cómo se migra el catálogo y la base de clientes existente.</li>
</ul>
<p>Desarrollé este circuito completo para una distribuidora mayorista de alimentos: e-commerce, presupuestos, pedidos y control de stock en un solo sistema.</p>
`,
  },

  // ───────────────────────── INMOBILIARIAS ─────────────────────────
  {
    id: 14,
    title: 'Sistema para inmobiliarias: propiedades, consultas y seguimiento en un solo lugar',
    category: 'Inmobiliarias',
    excerpt:
      'Cómo unificar tu cartera de propiedades, tu sitio web y el seguimiento de cada interesado para no perder consultas.',
    slug: 'sistema-para-inmobiliarias',
    publishedAt: '2026-12-15',
    ctaTopic: 'un sistema para mi inmobiliaria',
    content: `
<p>En una inmobiliaria, cada consulta que no se responde a tiempo es una oportunidad perdida. Sin embargo, es común que las propiedades estén cargadas en varios lugares y que las consultas lleguen por distintos canales sin un registro claro.</p>

<h2>Los problemas más comunes</h2>
<ul>
  <li>La cartera de propiedades vive en planillas, portales y mensajes, con datos que no coinciden.</li>
  <li>Las consultas llegan por teléfono, WhatsApp, portales y la web, y algunas quedan sin respuesta.</li>
  <li>No se sabe quién atendió a cada interesado ni en qué estado quedó.</li>
  <li>El sitio web propio no se actualiza o no aparece cuando alguien busca en Google.</li>
</ul>

<h2>Qué puede incluir un sistema a medida</h2>
<h3>Cartera de propiedades</h3>
<p>Fichas completas con fotos, características, estado (disponible, reservada, vendida) y asesor responsable. Una única fuente de datos.</p>
<h3>Sitio web con buscador</h3>
<p>Un sitio propio donde se publican las propiedades con filtros por zona, tipo y precio, pensado para que Google lo entienda y lo muestre.</p>
<h3>Consultas con seguimiento</h3>
<p>Cada interesado queda registrado con su historial: qué consultó, qué propiedades vio y cuál es el próximo paso.</p>
<h3>Agenda de visitas</h3>
<p>Coordinación de visitas por asesor y por propiedad, sin superposiciones.</p>
<h3>Panel interno y reportes</h3>
<p>Usuarios con roles y una vista de la actividad: consultas por propiedad, por canal y por asesor.</p>

<h2>Cómo se arma</h2>
<ol>
  <li>Se relevan tus procesos: cómo cargás propiedades, cómo recibís y seguís consultas.</li>
  <li>Se define un primer alcance (por ejemplo, cartera + sitio + consultas) y se amplía después.</li>
  <li>Se migran las propiedades existentes.</li>
  <li>Se publica en un servidor con mantenimiento y copias de seguridad.</li>
</ol>
<p>La conexión con portales inmobiliarios depende de las opciones que ofrezca cada uno, por lo que se evalúa caso por caso.</p>
`,
  },

  // ───────────────────────── SISTEMAS A MEDIDA ─────────────────────────
  {
    id: 15,
    title: 'Cuánto cuesta un sistema a medida (y de qué depende el precio)',
    category: 'Sistemas a medida',
    excerpt:
      'Los factores que realmente definen el costo de un sistema a medida, cómo comparar presupuestos y qué preguntar antes de contratar.',
    slug: 'cuanto-cuesta-un-sistema-a-medida',
    image: '/desarrollo-web.png',
    publishedAt: '2026-12-15',
    ctaTopic: 'un sistema a medida',
    content: `
<p>Es la primera pregunta de casi todos, y la respuesta honesta es: depende. Pero depende de cosas concretas que se pueden entender. Acá están los factores que definen el costo y cómo comparar presupuestos con criterio.</p>

<h2>Qué define el precio</h2>
<ul>
  <li><strong>Alcance:</strong> cuántas funciones y módulos incluye (turnos, pedidos, stock, reportes...).</li>
  <li><strong>Usuarios y roles:</strong> no es lo mismo un sistema para una persona que para un equipo con distintos permisos.</li>
  <li><strong>Integraciones:</strong> conexión con pagos, facturación, correo, WhatsApp u otros sistemas.</li>
  <li><strong>Migración de datos:</strong> pasar la información que hoy está en planillas o en otro sistema.</li>
  <li><strong>Diseño:</strong> una interfaz estándar o una pensada específicamente para tu marca y tu equipo.</li>
  <li><strong>Infraestructura:</strong> servidor, base de datos, copias de seguridad y seguridad.</li>
</ul>

<h2>Cómo se reduce el riesgo: por etapas</h2>
<p>En lugar de definir todo desde el comienzo, conviene empezar por lo que más duele (la primera etapa) y construir sobre eso. Así se invierte de a poco, se prueba con el uso real y se ajusta antes de seguir.</p>

<h2>Costos que continúan después de la entrega</h2>
<p>Un sistema es algo vivo. Después del desarrollo hay costos recurrentes que conviene tener claros desde el principio:</p>
<ul>
  <li>Servidor y dominio.</li>
  <li>Copias de seguridad y monitoreo.</li>
  <li>Actualizaciones de seguridad.</li>
  <li>Soporte y mejoras.</li>
</ul>

<h2>Cómo comparar presupuestos</h2>
<ul>
  <li>Que detalle qué incluye y qué no.</li>
  <li>Que explique quién es dueño del código y los datos.</li>
  <li>Que aclare dónde se aloja el sistema y quién lo mantiene.</li>
  <li>Que tenga etapas con entregas visibles, no una única entrega al final.</li>
  <li>Que indique cómo se manejan los cambios durante el proyecto.</li>
</ul>

<h2>Preguntas para hacerle a quien te lo desarrolla</h2>
<ol>
  <li>¿Trabajaste con negocios parecidos al mío?</li>
  <li>¿Cómo vamos a validar que el sistema resuelve lo que necesito?</li>
  <li>¿Qué pasa si más adelante quiero agregar funciones?</li>
  <li>¿Quién se ocupa si el sistema deja de funcionar?</li>
</ol>

<h2>El primer paso: un diagnóstico</h2>
<p>La forma más confiable de tener un número real es una conversación corta donde se define qué problema resolver, para cuántas personas y con qué prioridad. Con eso se puede proponer un alcance y una primera etapa.</p>
`,
  },
  {
    id: 16,
    title: 'Sistema a medida vs. software ya hecho: cuándo conviene cada uno',
    category: 'Sistemas a medida',
    excerpt:
      'Una comparación honesta entre usar un software estándar o desarrollar uno propio, con criterios claros para decidir.',
    slug: 'sistema-a-medida-vs-software-enlatado',
    publishedAt: '2026-12-15',
    ctaTopic: 'evaluar si me conviene un sistema a medida',
    content: `
<p>No siempre conviene desarrollar un sistema propio. A veces un software estándar resuelve el problema. Lo importante es decidir con criterio.</p>

<h2>La comparación</h2>
<table>
  <thead>
    <tr><th></th><th>Software ya hecho</th><th>Sistema a medida</th></tr>
  </thead>
  <tbody>
    <tr><td>Puesta en marcha</td><td>Rápida</td><td>Requiere desarrollo</td></tr>
    <tr><td>Se adapta a tu forma de trabajar</td><td>Vos te adaptás al software</td><td>El sistema se adapta a vos</td></tr>
    <tr><td>Costo inicial</td><td>Menor</td><td>Mayor</td></tr>
    <tr><td>Costo a largo plazo</td><td>Suscripción que crece con usuarios o módulos</td><td>Mantenimiento acordado</td></tr>
    <tr><td>Integraciones propias</td><td>Limitadas a lo que ofrece</td><td>Según lo que necesites</td></tr>
    <tr><td>Crecimiento</td><td>Depende de las opciones del producto</td><td>Se amplía según tu negocio</td></tr>
  </tbody>
</table>

<h2>Cuándo conviene un software ya hecho</h2>
<ul>
  <li>Tu proceso es muy estándar y el software lo cubre casi por completo.</li>
  <li>Necesitás empezar ya y con poca inversión.</li>
  <li>Todavía estás probando tu modelo de negocio.</li>
</ul>

<h2>Cuándo conviene un sistema a medida</h2>
<ul>
  <li>Tu forma de trabajar tiene reglas propias que el software no contempla.</li>
  <li>Hoy combinás varias herramientas y planillas para cubrir un único proceso.</li>
  <li>Pagás por funciones que no usás y te faltan otras que sí necesitás.</li>
  <li>Querés que el sistema sea un activo de tu negocio y no depender de un tercero.</li>
  <li>Necesitás conectar la tienda, la administración y el stock en un solo lugar.</li>
</ul>

<h2>Una forma de decidir</h2>
<p>Hacete tres preguntas: ¿cuánto tiempo pierde mi equipo adaptándose a la herramienta?, ¿qué me impide hacer hoy?, ¿cuánto pago ya en suscripciones? Si las respuestas pesan, probablemente valga la pena evaluar un sistema a medida.</p>
`,
  },

  // ───────────────────────── INFRAESTRUCTURA ─────────────────────────
  {
    id: 17,
    title: 'Dónde vive tu sistema: servidor, copias de seguridad y seguridad básica',
    category: 'Infraestructura',
    excerpt:
      'Un sistema no termina cuando se desarrolla. Qué necesita para funcionar sin caerse y sin perder datos.',
    slug: 'servidor-backups-sistema-en-produccion',
    publishedAt: '2026-12-15',
    ctaTopic: 'alojamiento y mantenimiento para mi sistema',
    content: `
<p>Un sistema puede estar perfectamente programado y aun así fallar si el lugar donde vive no se cuida: servidor sin actualizar, sin copias de seguridad o sin nadie atento cuando algo se cae.</p>

<h2>Qué necesita un sistema en producción</h2>
<h3>Un servidor adecuado</h3>
<p>Un servidor privado virtual (VPS) permite controlar los recursos, la configuración y la base de datos, y es una opción habitual para sistemas a medida.</p>
<h3>HTTPS</h3>
<p>La conexión cifrada es obligatoria cuando se manejan datos de clientes, pacientes o pedidos.</p>
<h3>Copias de seguridad</h3>
<p>Una buena práctica es la regla 3-2-1: tres copias de los datos, en dos tipos de almacenamiento distintos, y una de ellas fuera del servidor. Y lo más importante: probar de vez en cuando que se pueden restaurar.</p>
<h3>Control de la base de datos</h3>
<p>Accesos restringidos, usuarios con permisos mínimos y respaldos periódicos de la información.</p>
<h3>Actualizaciones</h3>
<p>El sistema operativo y las librerías necesitan parches de seguridad con regularidad.</p>
<h3>Monitoreo</h3>
<p>Detectar que algo falló antes de que lo note el cliente.</p>

<h2>Qué pasa si no se cuida</h2>
<ul>
  <li>Una caída del servidor deja al negocio sin poder operar.</li>
  <li>Sin copias de seguridad, un error o una falla puede significar perder datos.</li>
  <li>Sin actualizaciones, aumenta el riesgo de vulnerabilidades.</li>
</ul>

<h2>Preguntas para hacerle a quien aloja tu sistema</h2>
<ol>
  <li>¿Dónde está alojado y quién lo administra?</li>
  <li>¿Cada cuánto se hacen copias y dónde se guardan?</li>
  <li>¿Se probó alguna vez restaurar una copia?</li>
  <li>¿Quién se entera si el sistema se cae y en cuánto tiempo?</li>
  <li>¿Quién tiene acceso al servidor y a la base de datos?</li>
</ol>
<p>Por eso desarrollo los sistemas, los publico en servidores privados y me ocupo de la base de datos: así hay una sola persona responsable de que todo funcione.</p>
`,
  },

  // ───────────────────────── SEO TÉCNICO ─────────────────────────
  {
    id: 1,
    title: 'SEO y GEO técnico: cómo lograr que tu web aparezca en Google y en las respuestas de la IA',
    category: 'SEO técnico',
    excerpt:
      'La base técnica para que tu sitio sea encontrado: indexación, velocidad, datos estructurados y cómo preparar el contenido para los buscadores y los asistentes de IA.',
    slug: 'como-aparecer-en-google',
    image: '/como-aparecer-en-google.png',
    publishedAt: '2025-08-04',
    updatedAt: '2026-12-15',
    ctaTopic: 'SEO técnico para mi web o sistema',
    content: `
<p>Aparecer en Google no depende solo del contenido: también depende de cómo está construido el sitio. Y hoy hay un segundo frente: las respuestas de asistentes de IA (ChatGPT, Gemini y otros), que toman información de la web para responder. Preparar un sitio para eso se conoce como GEO (Generative Engine Optimization).</p>
<p>Esta guía resume la base técnica. Nadie puede garantizar una posición, pero estos puntos hacen que tu sitio pueda ser encontrado y entendido.</p>

<h2>1. Verificá tu sitio en Google Search Console</h2>
<p>Agregá tu dominio en <a href="https://search.google.com/search-console/about" target="_blank" rel="noopener">Search Console</a> y verificá la propiedad. Desde ahí ves qué páginas están indexadas y si hay errores.</p>

<h2>2. Enviá un sitemap y revisá el robots.txt</h2>
<p>El sitemap le indica a Google qué páginas existen. El archivo robots.txt define qué se puede rastrear. Un error en robots.txt puede bloquear sin querer todo el sitio, así que conviene revisarlo.</p>

<h2>3. Cada página con su título y descripción</h2>
<p>Título claro, descripción útil y una única etiqueta h1 por página. Cada página debería responder a una búsqueda concreta, no a todas a la vez.</p>

<h2>4. Que se pueda rastrear sin depender de JavaScript</h2>
<p>Si el contenido se genera solo en el navegador, algunos buscadores y asistentes pueden no verlo. Frameworks como Next.js permiten generar las páginas en el servidor, lo que mejora la indexación.</p>

<h2>5. Velocidad y experiencia móvil</h2>
<p>Imágenes livianas, código ordenado y un diseño que funcione bien en el celular. Podés medirlo con <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener">PageSpeed Insights</a>.</p>

<h2>6. Datos estructurados (schema.org)</h2>
<p>Un marcado en formato JSON-LD le explica a buscadores y asistentes qué es cada cosa: una organización, un servicio, un artículo, una pregunta frecuente. Es una de las bases del GEO.</p>

<h2>7. Contenido pensado para responder</h2>
<ul>
  <li>Respondé la pregunta al comienzo y luego ampliá.</li>
  <li>Usá títulos que se parezcan a lo que la gente pregunta.</li>
  <li>Incluí secciones de preguntas frecuentes con respuestas directas.</li>
  <li>Mostrá quién sos, qué hacés y dónde: datos claros y consistentes en todo el sitio.</li>
</ul>

<h2>8. Presencia local</h2>
<p>Si atendés en una zona, un perfil de Google Business Profile con datos correctos suma visibilidad en búsquedas locales.</p>

<h2>9. Medí</h2>
<p>Search Console y un analizador de visitas muestran qué páginas reciben tráfico y qué búsquedas las traen. Con eso se decide qué mejorar.</p>

<h2>Checklist rápido</h2>
<ul>
  <li>Sitio verificado en Search Console</li>
  <li>Sitemap enviado y robots.txt revisado</li>
  <li>Título, descripción y h1 en cada página</li>
  <li>Contenido visible sin depender del navegador</li>
  <li>Velocidad y versión móvil revisadas</li>
  <li>Datos estructurados implementados</li>
  <li>Preguntas frecuentes con respuestas directas</li>
</ul>
<p>Cuando desarrollo un sitio o un sistema, esta base técnica se construye junto con el desarrollo, no como un agregado posterior.</p>
`,
  },

  // ───────────────────────── INTELIGENCIA ARTIFICIAL ─────────────────────────
  {
    id: 9,
    title: 'IA dentro de tu sistema: qué puede hacer un LLM por la gestión de tu negocio',
    category: 'Inteligencia Artificial',
    excerpt:
      'Qué es un LLM y cómo se integra con tus datos para responder consultas, resumir información y asistir a tu equipo, con sus límites y precauciones.',
    slug: 'que-es-un-llm',
    image: '/que-es-un-llm.png',
    publishedAt: '2025-09-16',
    updatedAt: '2026-12-15',
    ctaTopic: 'integrar IA en mi sistema',
    content: `
<p>ChatGPT, Claude y Gemini funcionan con un LLM (Large Language Model o modelo de lenguaje de gran tamaño): un sistema entrenado con grandes cantidades de texto que puede redactar, resumir, traducir, responder preguntas y ayudar a programar.</p>
<p>Usarlo en una conversación suelta es útil. Integrarlo dentro de tu sistema de gestión es otra cosa: puede trabajar con los datos de tu negocio.</p>

<h2>Qué puede hacer dentro de un sistema</h2>
<ul>
  <li><strong>Responder consultas</strong> sobre productos, precios o disponibilidad usando tu información real.</li>
  <li><strong>Resumir</strong> historiales, reclamos o conversaciones largas.</li>
  <li><strong>Clasificar</strong> consultas entrantes y derivarlas al área correcta.</li>
  <li><strong>Redactar borradores</strong> de presupuestos, respuestas o informes para que una persona los revise.</li>
  <li><strong>Buscar en documentos</strong> propios (manuales, procedimientos, contratos) y responder con esa base.</li>
</ul>

<h2>Cómo funciona (sin tecnicismos)</h2>
<p>El modelo por sí solo no conoce tu negocio. Se le da contexto: acceso controlado a los datos que necesita y herramientas concretas para consultar o ejecutar acciones. El sistema define qué puede ver, qué puede hacer y deja registro de lo que hizo.</p>

<h2>Límites que conviene conocer</h2>
<ul>
  <li><strong>Puede equivocarse con seguridad.</strong> A veces inventa datos. Por eso en tareas importantes una persona revisa antes de que algo se ejecute.</li>
  <li><strong>Datos sensibles:</strong> la información de clientes o pacientes requiere decidir con cuidado qué se envía a un servicio externo y bajo qué condiciones.</li>
  <li><strong>Permisos:</strong> la IA debe acceder solo a lo que cada usuario podría ver.</li>
  <li><strong>No es para todo:</strong> hay procesos donde una regla simple funciona mejor y es más barata.</li>
</ul>

<h2>Cuándo tiene sentido</h2>
<ol>
  <li>Hay una tarea repetitiva que consume tiempo del equipo.</li>
  <li>Existe información ordenada sobre la cual trabajar.</li>
  <li>Un error se puede detectar y corregir antes de causar un problema.</li>
</ol>
<p>Una buena forma de empezar es con un caso acotado (por ejemplo, un asistente que responda dudas sobre el catálogo) y ampliar a partir de los resultados. También desarrollé herramientas con IA, como los cuadernos de proyecto asistidos por IA de una plataforma de aprendizaje de desarrollo de software.</p>
`,
  },
  {
    id: 10,
    title: 'Agentes de IA: qué son y qué pueden automatizar en un consultorio, una inmobiliaria o una distribuidora',
    category: 'Inteligencia Artificial',
    excerpt:
      'La diferencia entre un chatbot, un agente de IA y una automatización, con ejemplos por rubro y las reglas para usarlos con supervisión.',
    slug: 'agentes-de-ia-para-empresas',
    image: '/agentes-de-iaempresas.png',
    publishedAt: '2026-09-05',
    updatedAt: '2026-12-15',
    ctaTopic: 'automatizar tareas con IA',
    content: `
<p>Un agente de IA no se limita a responder una pregunta: recibe un objetivo, analiza información, usa herramientas y ejecuta acciones dentro de reglas definidas y con supervisión humana.</p>

<h2>Chatbot, agente y automatización</h2>
<ul>
  <li><strong>Chatbot:</strong> responde preguntas con información configurada.</li>
  <li><strong>Agente de IA:</strong> analiza una situación, decide los pasos y puede ejecutar acciones (consultar datos, preparar un documento, derivar a una persona).</li>
  <li><strong>Automatización:</strong> conecta procesos con reglas fijas para eliminar tareas manuales. Es más simple y predecible.</li>
</ul>

<h2>Ejemplos por rubro</h2>
<h3>Consultorios</h3>
<ul>
  <li>Responder consultas frecuentes sobre horarios y prestaciones.</li>
  <li>Ayudar a reservar o reprogramar un turno.</li>
  <li>Preparar resúmenes administrativos para el equipo.</li>
</ul>
<h3>Inmobiliarias</h3>
<ul>
  <li>Clasificar las consultas según la propiedad y el interés.</li>
  <li>Sugerir propiedades similares a lo que busca el interesado.</li>
  <li>Registrar el seguimiento y recordar próximos pasos.</li>
</ul>
<h3>Distribuidoras</h3>
<ul>
  <li>Consultar disponibilidad de productos y armar un presupuesto preliminar.</li>
  <li>Avisar de stock bajo o diferencias detectadas.</li>
  <li>Dar a los clientes el estado de su pedido.</li>
</ul>

<h2>Reglas para usarlos bien</h2>
<ol>
  <li><strong>Permisos mínimos:</strong> el agente accede solo a lo necesario.</li>
  <li><strong>Supervisión:</strong> las acciones importantes las confirma una persona.</li>
  <li><strong>Registro:</strong> todo lo que hace queda guardado para poder revisarlo.</li>
  <li><strong>Derivación:</strong> ante la duda, pasa el caso a una persona.</li>
</ol>

<h2>¿Reemplazan a las personas?</h2>
<p>El objetivo es quitar tareas repetitivas para que el equipo se dedique a lo que requiere criterio: la atención, las decisiones y el trato con los clientes.</p>
`,
  },
];

const posts: Post[] = rawPosts
  .map((p) => ({ ...p, readTime: readTimeFromHtml(p.content) }))
  .sort((a, b) => (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt));

export default posts;

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
