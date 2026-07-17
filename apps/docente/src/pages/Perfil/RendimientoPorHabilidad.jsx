const COLOR_HABILIDAD = {
  Writing: "bg-skill-writing",
  Reading: "bg-skill-reading",
  Listening: "bg-skill-listening",
  Speaking: "bg-skill-speaking",
};

export default function RendimientoPorHabilidad({ habilidades }) {
  const maximoXp = Math.max(...habilidades.map((h) => h.xp), 1);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6">
      <h2 className="text-base sm:text-lg font-bold text-brand-midnight mb-4 sm:mb-5">
        Puntos por habilidad
      </h2>
      <div className="flex flex-col gap-4">
        {habilidades.map((h) => {
          const porcentaje = Math.round((h.xp / maximoXp) * 100);
          return (
            <div key={h.nombre} className="flex items-center gap-3 sm:gap-4">
              <span className="w-16 sm:w-24 shrink-0 text-xs sm:text-sm font-medium text-brand-midnight/80 truncate">
                {h.nombre}
              </span>
              <div className="flex-1 h-2.5 sm:h-3 bg-neutral-inactive/50 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${COLOR_HABILIDAD[h.nombre] || "bg-brand-steel"}`}
                  style={{ width: `${porcentaje}%` }}
                />
              </div>
              <span className="w-14 sm:w-16 shrink-0 text-right text-xs sm:text-sm font-bold text-brand-midnight">
                {h.xp} XP
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}