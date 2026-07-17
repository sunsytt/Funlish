import { X, CheckCircle2, Clock } from "lucide-react";
import { ESTILOS_ESTADO } from "./EstadoActividad";

function formatearFecha(fecha) {
  if (!fecha) return "—";
  return new Date(`${fecha}T00:00:00`).toLocaleDateString("es-MX", {
    day: "2-digit", month: "2-digit", year: "numeric",
  });
}

export default function ActividadDetalleModal({ actividad, onCerrar }) {
  const estiloEstado = ESTILOS_ESTADO.completada;
  const { alumnosAsignados = 0, alumnosCompletados = 0 } = actividad.progreso || {};
  const pendientes = Math.max(alumnosAsignados - alumnosCompletados, 0);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-2xl overflow-hidden">

        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-black text-brand-midnight truncate pr-3">{actividad.titulo}</h2>
          <button onClick={onCerrar} className="text-gray-400 hover:text-brand-midnight transition cursor-pointer shrink-0">
            <X size={20} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">

          <div>
            <p className="text-[11px] font-black uppercase tracking-wide text-gray-400 mb-1">Estado</p>
            <span className={`inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-full border ${estiloEstado.clases}`}>
              <CheckCircle2 size={13} /> {estiloEstado.texto}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wide text-gray-400 mb-1">Tema</p>
              <p className="text-sm font-bold text-brand-midnight">{actividad.temaNombre || "—"}</p>
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-wide text-gray-400 mb-1">Unidad</p>
              <p className="text-sm font-bold text-brand-midnight">{actividad.unidad || "—"}</p>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-black uppercase tracking-wide text-gray-400 mb-1">Disponibilidad</p>
            <p className="text-sm font-bold text-brand-midnight">{formatearFecha(actividad.fechaInicio)}</p>
            <p className="text-xs font-semibold text-gray-500">
              {actividad.horaInicio || "—"} – {actividad.horaFin || "—"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wide text-gray-400 mb-1">Duración</p>
              <p className="text-sm font-bold text-brand-midnight">{actividad.duracion} minutos</p>
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-wide text-gray-400 mb-1">Puntaje</p>
              <p className="text-sm font-bold text-brand-midnight">{actividad.valorPorItem} puntos</p>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4">
            <p className="text-[11px] font-black uppercase tracking-wide text-gray-400 mb-2">Alumnos</p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-status-success">
                <CheckCircle2 size={16} />
                <span className="text-sm font-bold text-brand-midnight">Entregadas: {alumnosCompletados}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock size={16} />
                <span className="text-sm font-bold text-brand-midnight">Pendientes: {pendientes}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}