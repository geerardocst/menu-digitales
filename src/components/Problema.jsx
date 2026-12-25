const opciones = [
  {
    id: 'papel',
    etiqueta: 'A · Papel o PDF',
    titulo: 'Una carta estática',
    descripcion: 'Se desactualiza apenas cambia un precio, no mide clics y te obliga a reimprimir.',
    destacado: false,
    href: '#comparativa',
    icono: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    id: 'caja',
    etiqueta: 'B · Sistema completo',
    titulo: 'Caro y amarrado',
    descripcion: 'Equipos costosos, contratos largos y te obliga a cambiar cómo trabaja tu equipo.',
    destacado: false,
    href: '#comparativa',
    icono: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    id: 'menu-360',
    etiqueta: 'C · Carta 360°',
    titulo: 'Tu Menú Inteligente',
    descripcion: 'Editable en segundos, con tu marca y datos reales de qué miran tus clientes.',
    destacado: true,
    href: '#planes',
    icono: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
];

export default function Problema() {
  return (
    <section
      id="problema"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      {/* Header estilo referencia beUI */}
      <div className="max-w-2xl mb-8 sm:mb-10">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
          El problema no es tu carta
        </span>
        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0A0A0A] leading-tight">
          Es lo que haces para vender con ella
        </h2>
        <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
          Hoy casi todos los locales eligen entre dos extremos que les cuestan plata o tiempo. Existe una tercera opción más simple.
        </p>
      </div>

      {/* Grid de 3 tarjetas estilo beUI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {opciones.map((opcion) => (
          <a
            key={opcion.id}
            href={opcion.href}
            className={`group flex flex-col justify-between p-6 rounded-3xl border transition-all duration-200 min-h-[210px] ${
              opcion.destacado
                ? 'bg-[#0A0A0A] border-[#0A0A0A] text-white hover:-translate-y-1 hover:shadow-xl'
                : 'bg-[#FAFAFA] border-neutral-200 text-[#0A0A0A] hover:bg-white hover:border-[#0A0A0A] hover:-translate-y-1 hover:shadow-md'
            }`}
          >
            {/* Fila superior: Ícono circular + flecha */}
            <div className="flex items-start justify-between">
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center ${
                  opcion.destacado
                    ? 'bg-[#D4FF2B] text-[#0A0A0A]'
                    : 'bg-white border border-neutral-200 text-[#0A0A0A]'
                }`}
              >
                {opcion.icono}
              </div>

              <span
                className={`text-lg leading-none transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                  opcion.destacado ? 'text-[#D4FF2B]' : 'text-neutral-400 group-hover:text-[#0A0A0A]'
                }`}
                aria-hidden="true"
              >
                ↗
              </span>
            </div>

            {/* Textos inferiores */}
            <div className="mt-8">
              <span
                className={`inline-block text-[11px] font-bold uppercase tracking-wider mb-1.5 ${
                  opcion.destacado ? 'text-[#D4FF2B]' : 'text-neutral-500'
                }`}
              >
                {opcion.etiqueta}
              </span>
              <h3 className="text-lg font-bold tracking-tight leading-snug">
                {opcion.titulo}
              </h3>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  opcion.destacado ? 'text-neutral-300' : 'text-neutral-600'
                }`}
              >
                {opcion.descripcion}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}