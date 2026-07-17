/**
 * Indicador de pasos tipo "puntos" — usado en los flujos de registro
 * (¿Quién eres? -> Tus datos) para mostrar en qué paso vas.
 *
 * Props:
 * - total: número total de pasos
 * - current: paso actual (1-indexado)
 */
export default function StepDots({ total, current }) {
  return (
    <div className="flex items-center gap-2 mb-6" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => i + 1).map((paso) => (
        <span
          key={paso}
          className={`w-3 h-3 rounded-full transition-colors duration-300 ${
            paso <= current ? "bg-brand-steel" : "bg-neutral-inactive"
          }`}
        />
      ))}
    </div>
  );
}