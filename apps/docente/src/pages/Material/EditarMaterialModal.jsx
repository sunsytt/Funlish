import { useState } from "react";
import { X, FileText, Video, Image as ImageIcon, Music } from "lucide-react";

const TIPOS_MATERIAL = [
  { valor: "documento", label: "Documento", icono: FileText },
  { valor: "video", label: "Video", icono: Video },
  { valor: "imagen", label: "Imagen", icono: ImageIcon },
  { valor: "audio", label: "Audio", icono: Music },
];

export default function EditarMaterialModal({ material, onCerrar, onEditado }) {
  const [nombre, setNombre] = useState(material?.nombre || "");
  const [tipo, setTipo] = useState(material?.tipo || "");
  const [descripcion, setDescripcion] = useState(material?.descripcion || "");
  const [url, setUrl] = useState(material?.url || "");
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);

  function validarFormulario() {
    const nuevosErrores = {};

    if (!nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio.";
    if (!tipo) nuevosErrores.tipo = "Selecciona un tipo de material.";

    if (!url.trim()) {
      nuevosErrores.url = "La URL es obligatoria.";
    } else {
      try {
        new URL(url.trim());
      } catch {
        nuevosErrores.url = "Ingresa una URL válida (ej. https://...).";
      }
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
        ...material,
        nombre: nombre.trim(),
        tipo,
        descripcion: descripcion.trim(),
        url: url.trim(),
      });
    } catch (error) {
      console.error("Error al editar material:", error);
      setErrores({ general: "Error de conexión con el servidor. Inténtalo de nuevo." });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl my-auto max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onCerrar}
          className="absolute top-5 right-5 text-gray-400 hover:text-[#031B45] transition cursor-pointer"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-black text-[#031B45] mb-1 pr-8">Editar material</h2>
        <p className="text-xs font-semibold text-gray-400 mb-5">
          Actualiza los datos de "{material?.nombre}"
        </p>

        <form onSubmit={manejarSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              URL <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className={`w-full rounded-xl border px-4 py-2 text-sm text-[#031B45] focus:outline-none focus:ring-2 ${
                errores.url ? "border-red-400 focus:ring-red-200" : "border-gray-300 focus:ring-gray-200"
              }`}
            />
            {errores.url && <p className="text-red-500 text-xs mt-1 font-semibold">{errores.url}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              Nombre <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Presentación Present Simple"
              className={`w-full rounded-xl border px-4 py-2 text-sm text-[#031B45] focus:outline-none focus:ring-2 ${
                errores.nombre ? "border-red-400 focus:ring-red-200" : "border-gray-300 focus:ring-gray-200"
              }`}
            />
            {errores.nombre && <p className="text-red-500 text-xs mt-1 font-semibold">{errores.nombre}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              Tipo <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {TIPOS_MATERIAL.map(({ valor, label, icono: Icono }) => (
                <button
                  key={valor}
                  type="button"
                  onClick={() => setTipo(valor)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                    tipo === valor
                      ? "border-[#4E7CAD] bg-[#EAF2FB] text-[#031B45]"
                      : "border-gray-300 text-gray-500 hover:border-gray-400"
                  }`}
                >
                  <Icono size={15} />
                  {label}
                </button>
              ))}
            </div>
            {errores.tipo && <p className="text-red-500 text-xs mt-1 font-semibold">{errores.tipo}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              Descripción <span className="text-gray-400 font-medium normal-case">(opcional)</span>
            </label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Breve descripción del material..."
              rows={2}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 text-sm text-[#031B45] focus:outline-none focus:ring-2 focus:ring-gray-200 resize-none"
            />
          </div>

          {errores.general && (
            <p className="text-red-500 text-xs font-bold">{errores.general}</p>
          )}

          <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onCerrar}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-gray-300 text-sm text-gray-600 hover:bg-gray-100 font-bold transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={enviando}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#4E7CAD] text-sm text-white hover:bg-[#031B45] disabled:bg-gray-400 font-bold transition shadow-sm"
            >
              {enviando ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}