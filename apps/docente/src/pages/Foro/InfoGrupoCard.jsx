import { Users } from "lucide-react";

export default function InfoGrupoCard({ nombreGrupo, cuatrimestre, docente, totalAlumnos }) {
  return (
    <div className="bg-white rounded-[20px] border border-gray-100 shadow-xs p-5 flex flex-col items-center text-center gap-2.5">
      <div className="flex items-center gap-2 text-brand-midnight">
        <Users size={18} />
        <span className="text-xs font-black">Información del grupo</span>
      </div>

      <div>
        <p className="text-base font-black text-brand-midnight leading-tight">{nombreGrupo}</p>
        <p className="text-xs font-semibold text-gray-500">{cuatrimestre}° Cuatrimestre</p>
      </div>

      <span
        className="text-brand-midnight text-xs font-bold px-4 py-1.5 rounded-full"
        style={{ backgroundColor: "#85F4C4" }}
      >
        Docente: {docente}
      </span>

      <p className="text-sm font-bold text-brand-midnight">{totalAlumnos} alumnos</p>
    </div>
  );
}