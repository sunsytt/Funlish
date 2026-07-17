import { PencilLine, Shuffle, Edit2, Trash2, CheckCircle2 } from "lucide-react";
import { calcularEstadoActividad, ESTILOS_ESTADO } from "./EstadoActividad";

const CONFIG_TIPO = {
  trivia: { texto: "Trivia", icono: PencilLine, bgIcono: "bg-amber-100", colorIcono: "text-amber-600" },
  scramble: { texto: "Scramble", icono: Shuffle, bgIcono: "bg-purple-100", colorIcono: "text-purple-600" },
};

function formatearFecha(fecha) {
  if (!fecha) return null;
  return new Date(fecha).toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" });
}

export default function ActividadCard({ actividad, onEditar, onEliminar, onVerDetalle }) {
  const estado = calcularEstadoActividad(actividad);
  const estiloEstado = ESTILOS_ESTADO[estado];
  const config = CONFIG_TIPO[actividad.tipo] || CONFIG_TIPO.trivia;
  const Icono = config.icono;
  const esInactiva = estado === "en_proceso";
  const esCompletada = estado === "completada";
  const fechaFormateada = formatearFecha(actividad.fechaCreacion || actividad.fechaPublicacion);

  return (
    <div
      onClick={esCompletada ? () => onVerDetalle?.(actividad) : undefined}
      className={`bg-white border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 transition-all hover:shadow-md ${
        esCompletada ? "cursor-pointer" : ""
      }`}
    >
      <div className={`w-14 h-14 rounded-full ${config.bgIcono} ${config.colorIcono} flex items-center justify-center shrink-0`}>
        <Icono size={22} />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-lg font-black text-brand-midnight leading-tight truncate">
          {actividad.titulo}
        </h4>

        {fechaFormateada && (
          <p className="text-xs font-semibold text-gray-400 mb-2">
            {fechaFormateada}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <span className="text-[11px] font-bold text-brand-midnight bg-brand-glacier/30 px-3 py-1 rounded-full">
            {config.texto}
          </span>
          <span className={`text-[11px] font-black px-3 py-1 rounded-full border ${estiloEstado.clases}`}>
            {estiloEstado.texto}
          </span>
        </div>
      </div>

      <div className="shrink-0 flex items-center gap-2">
        {esInactiva ? (
          <>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onEditar?.(actividad); }}
              className="flex items-center justify-center gap-1.5 text-xs font-bold text-brand-midnight bg-gray-200 hover:bg-gray-300 px-4 py-1.5 rounded-full transition cursor-pointer min-w-[110px]"
            >
              <Edit2 size={14} /> Editar
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onEliminar?.(actividad); }}
              aria-label="Eliminar actividad"
              className="flex items-center justify-center text-status-error bg-status-error/10 hover:bg-status-error/20 w-9 h-9 rounded-full transition cursor-pointer shrink-0"
            >
              <Trash2 size={16} />
            </button>
          </>
        ) : esCompletada ? (
          <span className="flex items-center gap-1.5 text-xs font-bold text-status-success bg-status-success/10 px-4 py-1.5 rounded-full">
            <CheckCircle2 size={14} /> Completada
          </span>
        ) : (
          <span className="text-xs font-bold text-white bg-button-DEFAULT px-4 py-1.5 rounded-full">
            En curso
          </span>
        )}
      </div>
    </div>
  );
}