export default function Faq() {
  const items = [
    ['¿Cuánto tarda en estar listo?', 'En minutos. Solo necesitamos tu carta actual y decidimos juntos cómo debe verse tu marca.'],
    ['¿Hay contratos o permanencia?', 'No hay permanencia ni contratos amarrados. Puedes activar el servicio con tranquilidad.'],
    ['¿Tengo que comprar equipos o cambiar mi forma de trabajar?', 'No. Funciona con tu operación actual y no necesitas cambiar cajas, equipos ni procesos.'],
    ['¿Por qué dicen menos de $870 al día?', 'Porque el Plan Pro tiene una mantención mensual de $25.990, equivalente a menos de $870 por día.'],
    ['¿Puedo editar mis precios con seguridad?', 'Sí. Solo tú puedes editar tus precios, fotos y platos agotados desde tu panel privado. Tus clientes solo ven la carta.'],
  ];
  return (
    <section className="bg-neutral-50 border-y border-neutral-200"><div className="max-w-3xl mx-auto px-5 py-12 sm:py-16"><h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-center">Preguntas rápidas</h2><div className="mt-8 space-y-3">{items.map(([question, answer], index) => <details key={question} className="rounded-2xl border border-neutral-200 bg-white p-5" open={index === 0}><summary className="cursor-pointer font-bold text-sm">{question}</summary><p className="mt-2 text-sm leading-relaxed text-neutral-600">{answer}</p></details>)}</div></div></section>
  );
}
