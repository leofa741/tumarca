const ACENTO = "#C6F24E"; // cambialo por tu color de marca

const soluciones = [
    {
        rubro: "Distribución mayorista",
        titulo: "Comercio y operación en un solo sistema",
        texto: "Para distribuidoras de alimentos que venden, presupuestan y controlan mercadería.",
        modulos: ["E-commerce", "Presupuestos", "Pedidos", "Stock", "Auditoría de stock"],
    },
    {
        rubro: "Salud",
        titulo: "Gestión para consultorios de kinesiología",
        texto: "La agenda de pacientes y la administración del consultorio, conectadas.",
        modulos: ["Reserva de turnos", "Administración interna"],
    },
    {
        rubro: "Real estate",
        titulo: "Sistemas para inmobiliarias",
        texto: "Desarrollo a medida según la forma de trabajo de cada inmobiliaria.",
        modulos: ["Desarrollo a medida"],
    },
];

const etapas = [
    ["Relevamiento", "Entendemos cómo trabaja tu empresa hoy."],
    ["Desarrollo", "Construimos el sistema sobre tus procesos."],
    ["Puesta en producción", "Lo publicamos en un servidor privado."],
    ["Datos", "Administramos la base de datos del sistema."],
];

export default function HistoriasReales({ whatsappUrl }: { whatsappUrl: string }) {
    return (
        <section className="mx-auto max-w-6xl px-6 py-24 md:px-8">
            <header className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: ACENTO }}>
                    Soluciones
                </p>
                <h2 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
                    Software a medida para empresas que están creciendo
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-neutral-400">
                    Diseñamos, desarrollamos y ponemos en producción los sistemas
                    con los que tu negocio opera todos los días.
                </p>
            </header>

            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-3">
                {soluciones.map(({ rubro, titulo, texto, modulos }) => (
                    <article key={rubro} className="flex flex-col bg-neutral-950 p-8">
                        <p className="text-sm font-medium" style={{ color: ACENTO }}>{rubro}</p>
                        <h3 className="mt-3 text-xl font-semibold text-white">{titulo}</h3>
                        <p className="mt-3 leading-relaxed text-neutral-400">{texto}</p>
                        <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                            {modulos.map((m) => (
                                <li key={m} className="rounded-full border border-white/15 px-3 py-1 text-xs text-neutral-300">
                                    {m}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>

            <ol className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {etapas.map(([nombre, detalle], i) => (
                    <li key={nombre} className="border-t border-white/15 pt-5">
                        <span className="font-mono text-xs" style={{ color: ACENTO }}>0{i + 1}</span>
                        <h4 className="mt-2 font-semibold text-white">{nombre}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-neutral-400">{detalle}</p>
                    </li>
                ))}
            </ol>

            <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 p-8 md:flex-row md:items-center">
                <p className="text-xl font-semibold text-white">
                    ¿Tu operación ya no entra en una planilla?
                </p>
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg px-6 py-3 text-sm font-semibold text-neutral-950 transition-opacity hover:opacity-85"
                    style={{ backgroundColor: ACENTO }}
                >
                    Hablemos de tu proyecto
                </a>
            </div>
        </section>
    );
}