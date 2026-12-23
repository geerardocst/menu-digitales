export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between gap-4">
        <a href="https://linajestudio.cl" target="_blank" rel="noreferrer" className="flex items-center">
          <img src="/logo-linaje.png" alt="Linaje Studio" className="h-8 sm:h-9 w-auto object-contain" />
        </a>
        <nav className="flex items-center gap-5 sm:gap-7">
          <a href="https://mytoli.linajestudio.cl" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider text-neutral-700 hover:text-black transition">Ver demo</a>
          <a href="#planes" className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider text-neutral-700 hover:text-black transition">Planes</a>
          <a href="https://linajestudio.cl" target="_blank" rel="noreferrer" className="hidden md:inline-block text-[11px] font-bold uppercase tracking-wider text-neutral-700 hover:text-black transition">El Estudio</a>
          <a href="https://wa.me/56939566653?text=Hola%20Linaje%20Studio!%20Quiero%20asesor%C3%ADa%20gratis%20para%20mi%20men%C3%BA%20digital." target="_blank" rel="noreferrer" className="btn-liquid bg-[#D4FF2B] hover:bg-[#c2ef18] inline-flex items-center px-5 py-2.5 rounded-full text-[#0A0A0A] text-xs font-extrabold transition border border-[#D4FF2B]">Asesoría gratis</a>
        </nav>
      </div>
    </header>
  );
}
