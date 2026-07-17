import { AlertTriangle } from "lucide-react";

export default function ConfirmarEliminarActividadModal({ actividad, enviando, onConfirmar, onCancelar }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-2xl p-6 text-center">
        <div className="w-14 h-14 rounded-full bg-status-error/10 text-status-error flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={26} />
        </div>
        <h3 className="text-lg font-black text-brand-midnight mb-1">¿Eliminar actividad?</h3>
        <p className="text-sm text-gray-500 font-semibold mb-6">
          Vas a eliminar <span className="font-bold text-brand-midnight">"{actividad?.titulo}"</span>. Esta acción no se puede deshacer.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center">
          <button
            type="button"
            disabled={enviando}
            onClick={onCancelar}
            className="w-full sm:w-auto px-4 py-2 rounded-full border border-gray-300 text-xs text-gray-600 hover:bg-gray-100 disabled:opacity-50 font-bold transition"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={enviando}
            onClick={onConfirmar}
            className="w-full sm:w-auto px-5 py-2 rounded-full bg-status-error text-xs text-white hover:bg-status-error/90 disabled:opacity-60 font-bold transition shadow-sm"
          >
            {enviando ? "Eliminando..." : "Sí, eliminar"}
          </button>
        </div>
      </div>
    </div>
  );
}