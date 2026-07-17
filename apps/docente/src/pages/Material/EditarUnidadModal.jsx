import { useState } from "react";

export default function EditarUnidadModal({ unidad, onCerrar, onEditado }) {
  const [nombre, setNombre] = useState(unidad?.nombre || "");
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);

  function validarFormulario() {
    const nuevosErrores = {};
    if (!nombre.trim()) {
      nuevosErrores.nombre = "El nombre de la unidad es obligatorio.";
    } else if (nombre.trim().length < 3) {
      nuevosErrores.nombre = "El nombre debe tener al menos 3 caracteres.";
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  async function manejarSubmit(e) {
    e.preventDefault();
    if (!validarFormulario()) return;

    setEnviando(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500)); // Delay simulado API

      onEditado({
        ...unidad,
        nombre: nombre.trim(),
      });
    } catch (error) {
      console.error("Error al editar unidad:", error);
      setErrores({ general: "Error de conexión con el servidor. Inténtalo de nuevo." });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl transition-all md:p-8 my-auto max-h-[95vh] overflow-y-auto">
        <h2 className="text-xl md:text-2xl font-black text-[#031B45] mb-5">
          Editar Unidad {unidad?.numeroUnidad}
        </h2>

        <form onSubmit={manejarSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs md:text-sm font-bold text-gray-500 mb-1">
              Nombre de la Unidad
            </label>
            <input
              type="text"
              placeholder="Ej. Introducción al Present Simple"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className={`w-full rounded-xl border px-4 py-2 text-sm text-[#031B45] focus:outline-none focus:ring-2 ${
                errores.nombre ? "border-red-400 focus:ring-red-200" : "border-gray-300 focus:ring-gray-200"
              }`}
            />
            {errores.nombre && (
              <p className="text-red-500 text-xs mt-1 font-semibold">{errores.nombre}</p>
            )}
          </div>

          {errores.general && (
            <p className="text-red-500 text-xs md:text-sm font-bold">{errores.general}</p>
          )}

          <div className="flex flex-col sm:flex-row justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onCerrar}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-gray-300 text-sm text-gray-600 hover:bg-gray-100 font-bold transition order-2 sm:order-1"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={enviando}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#4E7CAD] text-sm text-white hover:bg-[#031B45] disabled:bg-gray-400 font-bold transition shadow-sm order-1 sm:order-2"
            >
              {enviando ? "Guardando..." : "Guardar Cambios"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}