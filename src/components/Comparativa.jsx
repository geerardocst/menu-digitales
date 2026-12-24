import { useState } from 'react';

const opcionesComparacion = [
  { id: 'papel', nombre: 'Carta papel' },
  { id: 'caja', nombre: 'Sistema de caja' },
];

const filas = [
  {
    feature: 'Ves qué miran y les gusta antes de pedir',
    tuMenu: { incluido: true, texto: 'Incluido' },
    papel: { incluido: false, texto: 'No incluido' },
    caja: { incluido: false, texto: 'No incluido' },
  },
  {
    feature: 'Favoritos y calificaciones en tiempo real',
    tuMenu: { incluido: true, texto: 'Incluido' },
    papel: { incluido: false, texto: 'No incluido' },
    caja: { incluido: false, texto: 'No incluido' },
  },
  {
    feature: 'Horarios y días con más clientes',
    tuMenu: { incluido: true, texto: 'Incluido' },
    papel: { incluido: false, texto: 'No incluido' },
    caja: { incluido: false, texto: 'No incluido' },
  },
  {
    feature: 'Aviso automático si se agota un plato',
    tuMenu: { incluido: true, texto: 'Automático' },
    papel: { incluido: false, texto: 'No incluido' },
    caja: { incluido: false, texto: 'Manual' },
  },
  {
    feature: 'Detecta qué platos dejan menos ganancia',
    tuMenu: { incluido: true, texto: 'Incluido' },
    papel: { incluido: false, texto: 'No incluido' },
    caja: { incluido: false, texto: 'Solo inventario' },
  },
  {
    feature: 'Sin comprar equipos ni cambiar tu forma de trabajar',
    tuMenu: { incluido: true, texto: 'Incluido' },
    papel: { incluido: true, texto: 'Incluido' },
    caja: { incluido: false, texto: 'Te obliga a migrar' },
  },
  {
    feature: 'Costo bajo y sin contratos amarrados',
    tuMenu: { incluido: true, texto: 'Incluido' },
    papel: { incluido: false, texto: 'Gasto en reimprimir' },
    caja: { incluido: false, texto: 'Con contrato' },
  },
];

function BadgeEstado({ item, destacado = false }) {
  return (
    <div className="flex items-center justify-center sm:justify-start gap-2">
      <span
        className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
          item.incluido
            ? destacado
              ? 'bg-[#D4FF2B] text-[#0A0A0A]'
              : 'bg-neutral-200 text-[#0A0A0A]'
            : 'bg-neutral-100 text-neutral-400'
        }`}
      >
        {item.incluido ? '✓' : '—'}
      </span>
      <span
        className={`hidden sm:inline text-sm ${
          item.incluido
            ? destacado
              ? 'text-[#0A0A0A] font-semibold'
              : 'text-neutral-700'
            : 'text-neutral-500'
        }`}
      >
        {item.texto}
      </span>
    </div>
  );
}

export default function Comparativa() {
  const [contra, setContra] = useState('papel');
  const [soloDiferencias, setSoloDiferencias] = useState(false);

  const filasVisibles = soloDiferencias
    ? filas.filter((f) => f.tuMenu.incluido !== f[contra].incluido || f.tuMenu.texto !== f[contra].texto)
    : filas;

  const nombreContra = opcionesComparacion.find((o) => o.id === contra)?.nombre;
  const totalDiferencias = filas.filter(
    (f) => f.tuMenu.incluido !== f[contra].incluido || f.tuMenu.texto !== f[contra].texto
  ).length;

  return (
    <section
      id="comparativa"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
        <span className="inline-block bg-[#D4FF2B] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3">
          Los detalles hacen la diferencia
        </span>
        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0A0A0A]">
          Tu Menú Inteligente vs. lo tradicional
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-neutral-600">
          Compara lo que obtienes frente a una carta impresa o un sistema de caja tradicional.
        </p>
      </div>

      {/* Controles superiores */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <label htmlFor="comparar-con" className="text-sm text-neutral-600 whitespace-nowrap">
            Comparar con
          </label>
          <select
            id="comparar-con"
            value={contra}
            onChange={(e) => setContra(e.target.value)}
            className="text-sm font-semibold text-[#0A0A0A] bg-white border border-neutral-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D4FF2B]"
          >
            {opcionesComparacion.map((opcion) => (
              <option key={opcion.id} value={opcion.id}>
                {opcion.nombre}
              </option>
            ))}
          </select>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-neutral-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={soloDiferencias}
            onChange={(e) => setSoloDiferencias(e.target.checked)}
            className="w-4 h-4 rounded accent-[#0A0A0A]"
          />
          Solo diferencias
        </label>
      </div>

      {/* Tabla Head-to-Head */}
      <div className="bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm">
        {/* Header de columnas */}
        <div className="grid grid-cols-[1.6fr_0.9fr_0.9fr] sm:grid-cols-[1.8fr_1fr_1fr] items-end gap-2 px-4 py-4 sm:px-6 sm:py-5 bg-[#F9FFE0] border-b border-[#D4FF2B]">
          <div className="text-xs sm:text-sm font-semibold text-neutral-600">
            Qué incluye
          </div>
          <div className="text-center sm:text-left">
            <div className="text-xs sm:text-base font-black text-[#0A0A0A] leading-tight">
              Tu Menú
            </div>
            <div className="hidden sm:block text-xs text-neutral-600 mt-0.5">
              Digital y con datos
            </div>
          </div>
          <div className="text-center sm:text-left">
            <div className="text-xs sm:text-base font-bold text-neutral-700 leading-tight whitespace-nowrap">
              {contra === 'papel' ? 'Papel' : 'Caja'}
            </div>
            <div className="hidden sm:block text-xs text-neutral-500 mt-0.5">
              {nombreContra}
            </div>
          </div>
        </div>

        {/* Filas */}
        <div className="divide-y divide-neutral-100">
          {filasVisibles.map((fila) => (
            <div
              key={fila.feature}
              className="grid grid-cols-[1.6fr_0.9fr_0.9fr] sm:grid-cols-[1.8fr_1fr_1fr] items-center gap-2 px-4 py-3.5 sm:px-6 sm:py-4 hover:bg-neutral-50/70 transition-colors"
            >
              <div className="text-xs sm:text-sm font-semibold text-[#0A0A0A] leading-snug pr-1">
                {fila.feature}
              </div>
              <BadgeEstado item={fila.tuMenu} destacado />
              <BadgeEstado item={fila[contra]} />
            </div>
          ))}
        </div>

        {/* Footer de la tabla */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3 sm:px-6 bg-neutral-50 border-t border-neutral-100 text-xs text-neutral-500">
          <span>Comparación referencial para locales gastronómicos.</span>
          <span className="font-medium text-neutral-700">
            {totalDiferencias} diferencias en {filas.length} funciones
          </span>
        </div>
      </div>
    </section>
  );
}