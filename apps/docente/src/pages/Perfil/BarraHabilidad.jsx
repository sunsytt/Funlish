export default function BarraHabilidad({ label, valor, maximo, unidad = "XP", color = "#4E7CAD" }) {
  const porcentaje = Math.min(100, Math.round((valor / maximo) * 100));

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-bold text-[#031B45] w-24 shrink-0 truncate">{label}</span>

      <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${porcentaje}%`, backgroundColor: color }}
        />
      </div>

      <span className="text-sm font-black shrink-0 w-20 text-right" style={{ color: "#7C3AED" }}>
        {valor} {unidad}
      </span>
    </div>
  );
}