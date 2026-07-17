import { useState } from "react";

export default function CrearTemaModal({ onCerrar, onCreado }) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);

  function validar() {
    const nuevosErrores = {};
    if (!nombre.trim()) nuevosErrores.nombre = "El nombre del tema es obligatorio.";
    else if (nombre.trim().length < 3) nuevosErrores.nombre = "Debe tener al menos 3 caracteres.";
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  async function manejarSubmit(e) {
    e.preventDefault();
    if (!validar()) return;
    setEnviando(true);
    try {
      await new Promise((r) => setTimeout(r, 500));
      onCreado({
        id: Date.now(),
        nombre: nombre.trim(),
        descripcion: descripcion.trim(),
        materiales: [],
      });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl my-auto max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-black text-[#031B45] mb-5">Crear Nuevo Tema</h2>

        <form onSubmit={manejarSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Nombre del tema</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Present Simple"
              className={`w-full rounded-xl border px-4 py-2 text-sm text-[#031B45] focus:outline-none focus:ring-2 ${
                errores.nombre ? "border-red-400 focus:ring-red-200" : "border-gray-300 focus:ring-gray-200"
              }`}
            />
            {errores.nombre && <p className="text-red-500 text-xs mt-1 font-semibold">{errores.nombre}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              Descripción <span className="text-gray-400 font-medium normal-case">(opcional)</span>
            </label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Breve descripción del tema..."
              rows={3}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 text-sm text-[#031B45] focus:outline-none focus:ring-2 focus:ring-gray-200 resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onCerrar}
              className="px-5 py-2.5 rounded-full border border-gray-300 text-sm text-gray-600 hover:bg-gray-100 font-bold transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={enviando}
              className="px-6 py-2.5 rounded-full bg-[#4E7CAD] text-sm text-white hover:bg-[#031B45] disabled:bg-gray-400 font-bold transition shadow-sm"
            >
              {enviando ? "Guardando..." : "Crear Tema"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}