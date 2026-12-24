const pasos = [
  {
    numero: '01',
    titulo: 'Nos mandas tu carta actual',
    descripcion: 'En PDF, foto o link. Tú no tienes que cargar ni escribir nada.',
    destacado: false,
  },
  {
    numero: '02',
    titulo: 'La armamos con tu marca',
    descripcion:
      'Diseñamos tu menú digital a medida según el plan que elijas y te entregamos tu QR listo para las mesas.',
    destacado: true,
  },
  {
    numero: '03',
    titulo: 'Escanean y tú ves los datos',
    descripcion:
      'Tus clientes navegan rápido y tú ves en vivo qué platos miran, guardan y recomiendan.',
    destacado: false,
  },
];

export default function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
        <span className="inline-block bg-[#D4FF2B] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3">
          Simple y sin complicaciones
        </span>
        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0A0A0A]">
          Cómo funciona
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        {pasos.map((paso) => (
          <div
            key={paso.numero}
            className={`flex lg:flex-col items-start gap-4 p-5 sm:p-6 rounded-3xl border transition-shadow ${
              paso.destacado
                ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-lg'
                : 'bg-white text-[#0A0A0A] border-neutral-200 shadow-sm'
            }`}
          >
            <div className="shrink-0 w-12 h-12 rounded-2xl bg-[#D4FF2B] text-[#0A0A0A] font-black text-lg flex items-center justify-center">
              {paso.numero}
            </div>

            <div>
              <h3
                className={`font-bold text-base sm:text-lg leading-snug ${
                  paso.destacado ? 'text-white' : 'text-[#0A0A0A]'
                }`}
              >
                {paso.titulo}
              </h3>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  paso.destacado ? 'text-neutral-300' : 'text-neutral-600'
                }`}
              >
                {paso.descripcion}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}