const PALETA = ["bg-brand-steel", "bg-skill-reading", "bg-skill-writing", "bg-skill-listening", "bg-cardColor-lavender"];

export default function RendimientoPorTemaAlumno({ datos }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6">
      <h2 className="text-base sm:text-lg font-bold text-brand-midnight mb-4 sm:mb-5">Rendimiento por tema</h2>
      <div className="flex flex-col gap-4">
        {datos.map((d, i) => (
          <div key={d.tema} className="flex items-center gap-3 sm:gap-4">
            <span className="w-24 sm:w-32 shrink-0 text-xs sm:text-sm font-medium text-brand-midnight/80 truncate">
              {d.tema}
            </span>
            <div className="flex-1 h-2.5 sm:h-3 bg-neutral-inactive/50 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${PALETA[i % PALETA.length]}`}
                style={{ width: `${d.porcentaje}%` }}
              />
            </div>
            <span className="w-10 sm:w-12 shrink-0 text-right text-xs sm:text-sm font-bold text-brand-midnight">
              {d.porcentaje}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}