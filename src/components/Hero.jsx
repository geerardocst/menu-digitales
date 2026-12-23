import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const heroRef = useRef(null);

  // Detecta el scroll sobre el Hero
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Parallax contenido para que NO tape las cards de los planes
  const phoneLeftY = useTransform(scrollYProgress, [0, 1], [-10, -28]);
  const phoneRightY = useTransform(scrollYProgress, [0, 1], [8, 16]);

  // Scroll interno suave dentro del Dashboard
  const screenRightY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <section
      ref={heroRef}
      className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14 pb-16 sm:pb-24 lg:pb-36 overflow-x-clip"
    >
      {/* Bloque verde lima compacto */}
      <div className="relative bg-[#D4FF2B] rounded-[2rem] px-5 pt-8 pb-10 sm:rounded-[2.5rem] sm:px-10 lg:px-16 lg:py-14 overflow-visible shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          
          {/* COLUMNA IZQUIERDA: Copy y botones */}
          <div className="lg:col-span-6 z-10 text-center lg:text-left flex flex-col items-center lg:items-start">
            <h1
              style={{ fontFamily: '"Zalando Sans Variable", sans-serif' }}
              className="uppercase text-[2.25rem] sm:text-5xl lg:text-[4.2rem] leading-[0.98] tracking-tight text-center lg:text-left text-[#0A0A0A]"
            >
              <span className="block font-black">CARTA 360°</span>
              <span className="block mt-1 font-light text-[2rem] sm:text-[2.7rem] lg:text-[3.4rem]">PARA TU NEGOCIO.</span>
            </h1>

            <h2 className="mt-4 text-[15px] sm:text-lg lg:text-[1.25rem] font-light leading-snug text-center lg:text-left max-w-xl text-[#0A0A0A]">
              Diseño con tu marca, experiencia para tus<br className="hidden lg:block" />
              clientes e información para vender más.
            </h2>

            {/* Botones */}
            <div className="mt-7 w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 relative z-30">
              <a
                href="https://mytoli.linajestudio.cl/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0A0A0A] text-white font-extrabold text-sm hover:bg-neutral-800 transition-all hover:-translate-y-0.5 shadow-lg group"
              >
                <span>Ver demo</span>
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>

              <a
                href="#planes"
                className="inline-flex items-center justify-center w-full sm:w-auto px-7 py-3.5 rounded-full bg-white text-[#0A0A0A] font-extrabold text-sm border-2 border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-all"
              >
                Ver planes
              </a>
            </div>
          </div>

          {/* COLUMNA DERECHA: 2 pantallas planas SIN líneas negras */}
          <div className="lg:col-span-6 mt-8 sm:mt-10 lg:mt-0 relative z-20 h-[320px] sm:h-[360px] lg:h-[340px] flex items-center justify-center">
            
            {/* Pantalla Trasera (Dashboard) - Fondo #ebecee, sin borde */}
            <motion.div
              style={{ y: phoneRightY, rotate: 6 }}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="absolute right-[3%] sm:right-[10%] lg:right-[0%] w-[170px] sm:w-[220px] lg:w-[250px] aspect-[9/18.5] rounded-[1.4rem] sm:rounded-[1.75rem] bg-[#ebecee] pt-5 sm:pt-7 px-1 overflow-hidden shadow-[0_24px_50px_-15px_rgba(10,10,10,0.3)] border-0 z-10"
            >
              <motion.img
                src="/mock-dashboard.png"
                alt="Dashboard Inteligente"
                style={{ y: screenRightY }}
                className="w-full h-full object-contain object-top scale-[1.04] will-change-transform"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </motion.div>

            {/* Pantalla Delantera (Menú MyToli) - Fondo #f7f2e8, sin borde */}
            <motion.div
              style={{ y: phoneLeftY, rotate: -6 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-[3%] sm:left-[12%] lg:left-[2%] w-[185px] sm:w-[235px] lg:w-[260px] aspect-[9/18.5] rounded-[1.4rem] sm:rounded-[1.75rem] bg-[#f7f2e8] pt-5 sm:pt-7 px-1 overflow-hidden shadow-[0_28px_60px_-15px_rgba(10,10,10,0.35)] border-0 z-20"
            >
              <video
                src="/mock-mitoli.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain object-top"
              />
            </motion.div>

          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        <span className="text-xs font-medium text-[#0A0A0A]">by</span>
        <img src="/logo-linaje.png" alt="Linaje Studio" className="h-5 sm:h-6 w-auto object-contain" />
      </div>
    </section>
  );
}