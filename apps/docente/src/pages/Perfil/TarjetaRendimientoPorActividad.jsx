const COLORES = { Trivia: "#FF9900", Scramble: "#A78BFA" };

const RADIO = 70;
const GROSOR = 22;
const CIRCUNFERENCIA = 2 * Math.PI * RADIO;

export default function TarjetaRendimientoPorActividad({ datos }) {
  const total = datos.reduce((suma, d) => suma + d.promedio, 0) || 1;

  // Calcula el offset acumulado de cada segmento sobre la circunferencia
  let acumulado = 0;
  const segmentos = datos.map((d) => {
    const proporcion = d.promedio / total;
    const largoSegmento = proporcion * CIRCUNFERENCIA;
    const segmento = {
      ...d,
      color: COLORES[d.tipo] || "#4E7CAD",
      largoSegmento,
      offset: acumulado,
    };
    acumulado += largoSegmento;
    return segmento;
  });

  const promedioGeneral = Math.round(total / datos.length);

  return (
    <div className="bg-white rounded-[24px] p-5 sm:p-6 border border-gray-100 shadow-xs">
      <h3 className="text-base sm:text-lg font-black text-[#031B45] mb-4 sm:mb-5">
        Rendimiento por tipo de actividad
      </h3>

      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
        {/* Dona */}
        <div className="relative shrink-0 w-40 h-40 sm:w-44 sm:h-44">
          <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
            {/* Pista de fondo */}
            <circle cx="90" cy="90" r={RADIO} fill="none" stroke="#F3F4F6" strokeWidth={GROSOR} />

            {segmentos.map((s) => (
              <circle
                key={s.tipo}
                cx="90"
                cy="90"
                r={RADIO}
                fill="none"
                stroke={s.color}
                strokeWidth={GROSOR}
                strokeDasharray={`${s.largoSegmento} ${CIRCUNFERENCIA - s.largoSegmento}`}
                strokeDashoffset={-s.offset}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            ))}
          </svg>

          {/* Texto centrado */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl sm:text-3xl font-black text-[#031B45]">{promedioGeneral}%</span>
            <span className="text-[10px] sm:text-xs font-bold text-gray-400">Promedio</span>
          </div>
        </div>

        {/* Leyenda */}
        <div className="flex flex-row sm:flex-col gap-4 sm:gap-3 flex-wrap justify-center">
          {segmentos.map((s) => (
            <div key={s.tipo} className="flex items-center gap-2.5">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: s.color }}
              />
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#031B45]">{s.tipo}</p>
                <p className="text-[11px] sm:text-xs font-semibold text-gray-400">{s.promedio}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}