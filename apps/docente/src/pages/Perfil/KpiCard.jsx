export default function KpiCard({ icono: Icono, label, valor, colorIcono = "#4E7CAD", bgIcono = "#E3F6FC" }) {
  return (
    <div className="bg-white rounded-[24px] p-5 border border-gray-100 shadow-xs flex items-center gap-4">
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: bgIcono, color: colorIcono }}
      >
        <Icono size={22} />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-black text-[#031B45] leading-tight truncate">{valor}</p>
        <p className="text-xs font-bold text-gray-400 truncate">{label}</p>
      </div>
    </div>
  );
}