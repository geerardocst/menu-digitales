export default function BeneficiosPills() {
  const pills = [
    ['Dashboard 30 días', false], ['Alertas de stock', true], ['Horarios pico', false], ['Sin permanencia', true], ['Listo en minutos', false],
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 py-8 border-y border-neutral-200">
      <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-3">
        {pills.map(([label, dark]) => (
          <span key={label} className={`benefit-pill${dark ? ' benefit-pill--dark' : ''}`}><span className="pill-check">✓</span><span>{label}</span></span>
        ))}
      </div>
    </section>
  );
}
