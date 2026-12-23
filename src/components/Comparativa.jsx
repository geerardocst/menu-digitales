const cross = <span className="inline-flex w-6 h-6 rounded-full bg-neutral-200 text-neutral-500 items-center justify-center"><svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg></span>;
const check = <span className="inline-flex w-6 h-6 rounded-full bg-[#0A0A0A] text-white items-center justify-center"><svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg></span>;

export default function Comparativa() {
  const rows = [
    ['Sabes qué miran y qué les gusta antes de pedir', 'Carta papel / caja: No te lo muestra', 'Carta papel / caja: No te lo muestra'],
    ['Favoritos y calificaciones en tiempo real', 'Carta papel / caja: No incluido', 'Carta papel / caja: No incluido'],
    ['Horarios y días con más clientes en tu local', 'Carta papel / caja: No incluido', 'Carta papel / caja: No incluido'],
    ['Aviso automático cuando se agota un plato', 'Papel: No', 'Sistema de caja: Manual'],
    ['Detecta qué platos te dejan menos ganancia', 'Papel: No', 'Sistema de caja: Solo inventario'],
    ['Sin comprar equipos ni cambiar cómo trabajas', 'Sin cambios', 'Sistema tradicional: Te obliga a cambiar todo'],
    ['Costo bajo y sin contratos amarrados', 'Papel: Gasto en reimprimir', 'Tradicional: Contrato'],
  ];
  const mobile = [
    ['Sabes qué miran y qué les gusta antes de pedir', 'Carta papel / caja: No te lo muestra'],
    ['Favoritos y calificaciones en tiempo real', 'Carta papel / caja: No incluido'],
    ['Horarios y días con más clientes en tu local', 'Carta papel / caja: No incluido'],
    ['Aviso automático cuando se agota un plato', 'Papel: No · Sistema de caja: Manual'],
    ['Detecta qué platos te dejan menos ganancia', 'Papel: No · Sistema de caja: Solo inventario'],
    ['Sin comprar equipos ni cambiar cómo trabajas', 'Sistema tradicional: Te obliga a cambiar todo'],
    ['Costo bajo y sin contratos amarrados', 'Papel: Gasto en reimprimir · Tradicional: Contrato'],
  ];
  return (
    <section id="comparativa" className="max-w-5xl mx-auto px-5 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10"><span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-neutral-500 mb-2">Comparativa rápida</span><h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0A0A]">¿Por qué tu carta debería ser inteligente?</h2><p className="mt-3 text-sm sm:text-base text-neutral-600">Tu carta actual es solo papel o un PDF. Esta te dice qué quiere tu cliente antes de que pida.</p></div>
      <div className="hidden md:block bg-white border border-neutral-200 rounded-3xl shadow-lg overflow-hidden">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50">
              <th className="py-3.5 px-6 text-xs font-bold uppercase tracking-wider text-neutral-500 w-[40%]">Lo que te da</th>
              <th className="py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-neutral-500 text-center">Papel o PDF</th>
              <th className="py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-neutral-500 text-center">Sistema tradicional</th>
              <th className="py-3.5 px-4 text-center bg-[#F4FFCC]"><span className="inline-block bg-[#D4FF2B] text-[#0A0A0A] text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full">Tu Menú Inteligente</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 text-sm text-[#0A0A0A]">
            {rows.map(([label, paper, traditional]) => (
              <tr key={label}>
                <td className="py-3 sm:py-3.5 px-6 font-semibold leading-snug">{label}</td>
                <td className="py-3 sm:py-3.5 px-4 text-center"><span className="text-xs text-neutral-500 leading-snug">{paper}</span></td>
                <td className="py-3 sm:py-3.5 px-4 text-center"><span className="text-xs text-neutral-500 leading-snug">{traditional}</span></td>
                <td className="py-3 sm:py-3.5 px-4 text-center bg-[#F7FFE0]">{check}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-3">
        <div className="bg-[#F4FFCC] border border-[#D4FF2B] rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between">
          <span className="font-black text-sm uppercase tracking-wide text-[#0A0A0A]">Tu Menú Inteligente</span>
          <span className="whitespace-nowrap bg-[#D4FF2B] text-[#0A0A0A] text-[11px] sm:text-xs font-black uppercase px-3 py-1.5 rounded-full">vs. lo tradicional</span>
        </div>
        <div className="bg-white border border-neutral-200 rounded-2xl px-4 py-2 divide-y divide-neutral-100">
          {mobile.map(([label, detail], index) => (
            <div key={label} className="flex items-start gap-3 py-3 sm:py-3.5">
              <span className="inline-flex w-5 h-5 mt-0.5 rounded-full bg-[#0A0A0A] text-white items-center justify-center shrink-0">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>
              </span>
              <div>
                <p className="text-[0.95rem] sm:text-base font-bold leading-snug text-[#0A0A0A]">{label}</p>
                <p className="text-xs text-neutral-500 mt-0.5 leading-snug">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
