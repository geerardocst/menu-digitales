import { useState } from 'react';

export default function ComoFunciona() {
  const [active, setActive] = useState(2);
  const steps = [
    ['01', 'Nos mandas tu carta actual'],
    ['02', 'Configuramos tu Menú Inteligente con tu marca y QR'],
    ['03', 'Tus clientes escanean y tú ves en vivo qué les gusta'],
  ];
  return (
    <section id="como-funciona" className="max-w-6xl mx-auto px-5 py-12 sm:py-16">
      <div className="text-center"><p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-neutral-500">Simple de activar</p><h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0A0A] mt-2">Cómo funciona</h2></div>
      <div onMouseLeave={() => setActive(2)} className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        {steps.map(([number, text], index) => {
          const step = index + 1;
          return (
            <article key={number} onMouseEnter={() => setActive(step)} className={`step-card scroll-reveal border border-neutral-300 bg-white rounded-3xl p-8 transition-all duration-300 cursor-pointer ${active === step ? 'step-active' : ''}`}>
              <span className={`step-number ${step === 2 ? 'text-5xl' : 'inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-[#D4FF2B]'} ${active === step && step === 2 ? 'text-[#D4FF2B]' : 'text-[#0A0A0A]'} font-black text-2xl`}>{number}</span>
              <p className="mt-4 text-lg sm:text-xl font-bold leading-snug">{text}</p>
            </article>
          );
        })}
      </div>
      <div className="relative mt-4 hidden h-5 items-center md:flex" aria-hidden="true">
        <div className="absolute left-[16.666%] right-[16.666%] h-px bg-neutral-300" />
        {[1, 2, 3].map((step, index) => (
          <span key={step} className={`absolute h-2.5 w-2.5 rounded-full transition-colors duration-300 ${index === 0 ? 'left-[16.666%] -translate-x-1/2' : index === 1 ? 'left-1/2 -translate-x-1/2' : 'right-[16.666%] translate-x-1/2'} ${active === step ? 'bg-[#D4FF2B] ring-2 ring-white' : 'bg-[#0A0A0A]'}`} />
        ))}
      </div>
    </section>
  );
}
