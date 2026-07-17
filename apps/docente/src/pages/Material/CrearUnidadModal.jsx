import { useState } from "react";

export default function CrearUnidadModal({ numeroSugerido, onCerrar, onCreado }) {
  const [nombre, setNombre] = useState("");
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
      await new Promise((resolve) => setTimeout(resolve, 600)); // Delay simulado API

      // El número ya no se captura aquí, lo asigna el componente padre (Material.jsx)
      onCreado({ nombre: nombre.trim() });
    } catch (error) {
      console.error("Error al crear unidad:", error);
      setErrores({ general: "Error de conexión con el servidor. Inténtalo de nuevo." });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-5 shadow-2xl transition-all md:p-8 my-auto max-h-[95vh] overflow-y-auto">
        <h2 className="text-xl md:text-2xl font-black text-brand-midnight mb-5">Crear Nueva Unidad</h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {/* Formulario */}
          <form onSubmit={manejarSubmit} className="flex flex-col gap-4 order-1">

            {/* Número de unidad: ya no editable, se muestra como dato fijo/automático */}
            <div>
              <label className="block text-xs md:text-sm font-bold text-brand-sidebar mb-1">
                Número de Unidad
              </label>
              <div className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-brand-midnight font-black flex items-center justify-between">
                <span>Unidad {numeroSugerido}</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Automático</span>
              </div>
            </div>

            <div>
              <label className="block text-xs md:text-sm font-bold text-brand-sidebar mb-1">
                Nombre de la Unidad
              </label>
              <input
                type="text"
                placeholder="Ej. Introducción al Present Simple"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className={`w-full rounded-xl border px-4 py-2 text-sm text-brand-midnight focus:outline-none focus:ring-2 ${
                  errores.nombre ? "border-status-error focus:ring-status-error/20" : "border-gray-300 focus:ring-brand-steel/20"
                }`}
              />
              {errores.nombre && (
                <p className="text-status-error text-xs mt-1 font-semibold">{errores.nombre}</p>
              )}
            </div>

            {errores.general && (
              <p className="text-status-error text-xs md:text-sm font-bold">{errores.general}</p>
            )}

            <div className="flex flex-col sm:flex-row justify-end gap-2 pt-4 mt-2 sm:mt-auto">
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
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-brand-steel text-sm text-white hover:bg-brand-midnight disabled:bg-gray-400 font-bold transition shadow-sm order-1 sm:order-2"
              >
                {enviando ? "Guardando..." : "Crear Unidad"}
              </button>
            </div>
          </form>

          {/* Panel de Vista Previa */}
          <div className="flex flex-col justify-center items-center border-t md:border-t-0 md:border-l border-gray-100 pt-5 md:pt-0 md:pl-6 order-2 md:order-2">
            <span className="text-[10px] md:text-xs font-black uppercase tracking-wider text-gray-400 mb-3">
              Vista previa en tiempo real
            </span>

            <div className="w-full max-w-[200px] md:max-w-[220px] aspect-[4/3] rounded-2xl border-2 border-dashed border-brand-glacier bg-brand-bgApp/60 flex flex-col justify-between p-4 md:p-5 transition-all shadow-sm">
              <div className="flex items-center justify-between">
                <div className="w-9 h-7 bg-brand-steelLight rounded-md relative before:content-[''] before:absolute before:-top-1.5 before:left-0 before:w-4 before:h-2 before:bg-brand-steelLight before:rounded-t-sm"></div>
                <span className="text-[10px] font-black bg-brand-glacier text-brand-midnight px-2 py-0.5 rounded-full">
                  U{numeroSugerido}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-[10px] font-bold text-brand-steel">Unidad {numeroSugerido}</p>
                <h4 className="text-xs md:text-sm font-black text-brand-midnight line-clamp-2 mt-0.5 break-words leading-tight">
                  {nombre.trim() || "Escribe un nombre..."}
                </h4>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}