import { Crown } from "lucide-react";

const MEDALLA = {
  1: "bg-status-warning text-white",
  2: "bg-neutral-inactive text-brand-midnight",
  3: "bg-brand-salmon text-white",
};

function iniciales(nombre) {
  return nombre.split(" ").slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

export default function RankingGrupalAlumno({ alumnos, alumnoActualId }) {
  const ranking = [...alumnos]
    .sort((a, b) => b.puntosAcumulados - a.puntosAcumulados)
    .map((a, i) => ({ ...a, puesto: i + 1 }));

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6">
      <div className="flex items-baseline justify-between mb-4 sm:mb-5">
        <h2 className="text-base sm:text-lg font-bold text-brand-midnight">Ranking del grupo</h2>
        <span className="text-xs sm:text-sm text-brand-midnight/50">{alumnos.length} alumnos</span>
      </div>

      <div className="flex flex-col gap-2">
        {ranking.map((a) => {
          const esActual = a.id === alumnoActualId;
          return (
            <div
              key={a.id}
              className={`flex items-center gap-3 sm:gap-4 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl transition ${
                esActual ? "bg-brand-steel/10 border-2 border-brand-steel" : "hover:bg-neutral-inactive/20"
              }`}
            >
              <span
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 ${
                  MEDALLA[a.puesto] ?? "bg-neutral-inactive/40 text-brand-midnight/70"
                }`}
              >
                {a.puesto <= 3 ? <Crown size={13} /> : a.puesto}
              </span>

              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-glacier shrink-0 flex items-center justify-center text-[10px] sm:text-xs font-bold text-brand-midnight">
                {iniciales(a.nombre)}
              </span>

              <span className={`flex-1 min-w-0 truncate text-sm sm:text-base font-medium ${esActual ? "text-brand-steel font-bold" : "text-brand-midnight"}`}>
                {a.nombre}
                {esActual && <span className="ml-2 text-xs font-semibold text-brand-steel">(Seleccionado)</span>}
              </span>

              <span className="text-status-warning font-bold text-xs sm:text-sm shrink-0">{a.puntosAcumulados} XP</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}