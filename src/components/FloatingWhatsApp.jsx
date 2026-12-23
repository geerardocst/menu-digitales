export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/56939566653?text=Hola%20Linaje%20Studio%2C%20quiero%20asesor%C3%ADa%20sobre%20Men%C3%BAs%20Inteligentes"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
      }}
      className="btn-liquid bg-[#D4FF2B] hover:bg-[#c2ef18] inline-flex items-center gap-2 px-5 py-3 rounded-full text-[#0A0A0A] font-extrabold text-sm border border-[#D4FF2B] shadow-2xl whitespace-nowrap"
    >
      Hablar por WhatsApp
    </a>
  );
}
