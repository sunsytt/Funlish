import { useState } from "react";

export default function ConfirmarEliminarUnidadModal({ unidad, onCancelar, onConfirmar }) {
  const [eliminando, setEliminando] = useState(false);

  async function manejarConfirmar() {
    setEliminando(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500)); // Delay simulado API
      onConfirmar();
    } finally {
      setEliminando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
        <h2 className="text-lg font-black text-[#031B45] mb-2">
          ¿Eliminar Unidad {unidad?.numeroUnidad}?
        </h2>
        <p className="text-sm text-gray-500 font-medium mb-6">
          Esta acción eliminará <span className="font-bold text-[#031B45]">"{unidad?.nombre}"</span> junto
          con todos sus temas y materiales asociados. Esta acción no se puede deshacer.
        </p>

        <div className="flex flex-col sm:flex-row justify-end gap-2">
          <button
            onClick={onCancelar}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-gray-300 text-sm text-gray-600 hover:bg-gray-100 font-bold transition"
          >
            Cancelar
          </button>
          <button
            onClick={manejarConfirmar}
            disabled={eliminando}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-red-500 text-sm text-white hover:bg-red-600 disabled:bg-gray-400 font-bold transition shadow-sm"
          >
            {eliminando ? "Eliminando..." : "Sí, eliminar"}
          </button>
        </div>
      </div>
    </div>
  );
}