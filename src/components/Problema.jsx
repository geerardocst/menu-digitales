export default function Problema() {
  return (
    <section className="max-w-6xl mx-auto px-5 py-12 sm:py-16">
      <div className="mb-8 text-center"><p className="text-xs font-black uppercase tracking-widest text-neutral-500">El problema no es tu carta</p><h2 className="mt-2 text-3xl sm:text-4xl font-black uppercase tracking-tight">Es lo que haces para vender con ella</h2></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article className="scroll-reveal card-depth p-6 sm:p-8"><span className="lime-bg inline-block rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#0A0A0A]">A · Carta de papel o PDF</span><h3 className="mt-5 text-lg sm:text-xl font-bold">Una carta estática</h3><ul className="mt-4 space-y-3 text-sm text-neutral-600"><li>• Se desactualiza apenas cambia un precio o plato.</li><li>• No sabes qué miran tus clientes.</li><li>• Las reimpresiones y cambios vuelven a costar.</li></ul></article>
        <article className="scroll-reveal card-depth p-6 sm:p-8"><span className="pill-depth inline-block px-3 py-1 text-[10px] font-black uppercase tracking-widest text-neutral-700">B · Sistema completo y caro</span><h3 className="mt-5 text-lg sm:text-xl font-bold">Caja + inventario completo</h3><ul className="mt-4 space-y-3 text-sm text-neutral-600"><li>• Equipos costosos y capacitación larga.</li><li>• Contratos que te mantienen amarrado.</li><li>• Te obliga a cambiar cómo ya trabajas.</li></ul></article>
      </div>
    </section>
  );
}
