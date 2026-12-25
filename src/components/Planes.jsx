const Check = () => <span className="lime-bg w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black text-[#0A0A0A] shrink-0 mt-0.5">✓</span>;

export default function Planes() {
  const basic = [
    <><strong>Hasta 40 productos</strong> en tu carta</>,
    'Plantilla estándar limpia y rápida, lista para usar',
    'Carga inicial de tu carta (editas precios y agotados tú mismo)',
    'Panel admin básico protegido con contraseña',
    <>URL bajo Linaje Studio: <strong>menu.linajestudio.cl/tulocal</strong></>,
    'Código QR simple en PNG (listo para imprimir)',
    'Multi-idioma (Español, Inglés y Portugués)',
  ];
  const pro = [
    <><strong className="text-white">1° mes de mantención gratis</strong> <span className="text-neutral-400">(luego $25.990/mes)</span></>,
    <><strong className="text-white">Branding 100% personalizado</strong> (colores, logo y tipografía)</>,
    <><strong className="text-white">Productos y categorías ilimitadas</strong> + fotos optimizadas y videos cortos</>,
    <><strong className="text-white">Multi-idioma</strong> (Español, Inglés y Portugués)</>,
    <><strong className="text-white">Dashboard Inteligente</strong> con estadísticas de los últimos 30 días</>,
    <><strong className="text-white">Interacciones en vivo:</strong> Favoritos, Estrellas y más vistos</>,
    <><strong className="text-white">Diseño de tótem de mesa con QR</strong> en PDF listo para imprenta <span className="text-neutral-400">(impresión física opcional aparte)</span></>,
    <><strong className="text-white">Actualizaciones asistidas y soporte ilimitado</strong> por WhatsApp</>,
    <><strong className="text-white">Alertas de stock</strong>, horarios pico e informe mensual accionable</>,
    <>Subdominio propio (<strong className="text-white">tulocal.linajestudio.cl</strong>) o conexión a tu web</>,
  ];

  return (
    <section id="planes" className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-20 scroll-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="stagger-4 rounded-2xl border border-neutral-200 bg-white p-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Plan Básico</span>
          <div className="mt-3 flex items-end gap-2"><strong className="text-4xl tracking-tight">$25.990</strong><span className="pb-1 text-xs text-neutral-500">pago único</span></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 block mt-4">BASE INCLUIDA:</span>
          <ul className="mt-4 space-y-3 text-xs sm:text-sm text-neutral-800">{basic.map((item, i) => <li key={i} className="flex items-start gap-2.5"><Check /><span>{item}</span></li>)}</ul>
          <a href="https://wa.me/56939566653?text=Hola%20Linaje%20Studio!%20Quiero%20cotizar%20el%20Plan%20B%C3%A1sico%20(%2425.990%20pago%20%C3%BAnico)%20para%20mi%20local." target="_blank" rel="noreferrer" className="btn-liquid mt-5 w-full inline-flex justify-center px-5 py-3 rounded-full border border-neutral-300 text-sm font-bold">Cotizar Plan Básico →</a>
        </article>

        <article className="stagger-5 relative bg-[#0A0A0A] text-white rounded-2xl border-2 border-[#D4FF2B] p-6 sm:p-8 flex flex-col justify-between shadow-2xl md:scale-[1.04] z-10">
          <span className="bg-[#D4FF2B] absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[#0A0A0A] text-[10px] font-black uppercase tracking-widest shadow-sm border border-[#D4FF2B] whitespace-nowrap">★ Más elegido · Plan Pro</span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-2">Plan Pro</h2>
          <div className="mt-5 mb-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 block mb-1">Implementación (pago único)</span>
            <div className="flex items-baseline gap-2"><span className="text-5xl font-black text-[#D4FF2B] tracking-tight">$79.990</span><span className="text-xs text-neutral-400 font-medium">/ única vez</span></div>
            <div className="mt-3 pt-3 border-t border-white/10 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#D4FF2B]">Lanzamiento: 1° mes de mantención gratis</span>
                <span className="text-[11px] font-extrabold text-[#0A0A0A] inline-flex items-center lime-bg px-3 py-1 rounded-full">Menos de $870 al día</span>
              </div>
              <p className="text-xs text-neutral-300">Desde el 2° mes: <strong className="text-white">$25.990 / mes</strong></p>
            </div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">TODO LO INCLUIDO:</span>
          <ul className="mt-4 space-y-3 text-xs sm:text-sm text-neutral-100">{pro.map((item, i) => <li key={i} className="flex items-start gap-2.5"><Check /><span>{item}</span></li>)}</ul>
          <a href="https://wa.me/56939566653?text=Hola%20Linaje%20Studio!%20Quiero%20cotizar%20el%20Plan%20Pro%20(%2479.990%20implementaci%C3%B3n%20%2B%201%C2%B0%20mes%20de%20mantenci%C3%B3n%20gratis%2C%20luego%20%2425.990%2Fmes)%20para%20mi%20local." target="_blank" rel="noreferrer" className="btn-liquid lime-bg lime-hover mt-5 w-full inline-flex justify-center px-5 py-3 rounded-full text-sm font-extrabold text-[#0A0A0A]">Cotizar Plan Pro →</a>
        </article>
      </div>
    </section>
  );
}