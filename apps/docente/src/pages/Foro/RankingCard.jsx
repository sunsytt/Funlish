import { User } from "lucide-react";

export default function RankingCard({ alumnos }) {
  return (
    <div className="bg-white rounded-[20px] border border-gray-100 shadow-xs p-4">
      <h3 className="text-sm font-black text-brand-midnight mb-3 text-center">Ranking</h3>

      <div className="flex flex-col gap-1">
        {alumnos.map((alumno, i) => (
          <div
            key={alumno.id}
            className="flex items-center gap-2 py-1.5 px-2 rounded-lg"
            style={i === 0 ? { backgroundColor: "#A7B0FF80" } : undefined}
          >
            <span className="text-xs font-black text-brand-midnight w-3 shrink-0">{i + 1}</span>

            <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center shrink-0">
              <User size={12} />
            </div>

            <span className="text-xs font-bold text-brand-midnight flex-1 truncate">{alumno.nombre}</span>

            <span className="text-xs font-black text-amber-500 shrink-0">{alumno.xp}</span>
            <span className="text-[9px] font-bold text-amber-500 shrink-0">XP</span>
          </div>
        ))}
      </div>
    </div>
  );
}