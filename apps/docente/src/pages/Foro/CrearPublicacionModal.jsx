import { useState } from "react";

export default function CrearPublicacionModal({ onCerrar, onPublicado }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [url, setUrl] = useState("");
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);

  function validar() {
    const nuevosErrores = {};

    if (!titulo.trim()) {
      nuevosErrores.titulo = "El título es obligatorio.";
    }

    if (!descripcion.trim()) {
      nuevosErrores.descripcion = "La descripción es obligatoria.";
    }

    if (url.trim()) {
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
    if (!validar()) return;

    setEnviando(true);
    try {
      // TODO: cuando conectes la API real, la respuesta del backend debe
      // incluir el timestamp de creación (ej. { id, fecha, ... }), y ese
      // "fecha" es el que se usa aquí — nunca generado con new Date() en el
      // navegador, porque el reloj del usuario puede estar mal configurado.
      //
      // const respuesta = await fetch("/api/publicaciones", {
      //   method: "POST",
      //   body: JSON.stringify({ titulo, descripcion, url }),
      // });
      // const datos = await respuesta.json();

      await new Promise((r) => setTimeout(r, 500)); // Delay simulado API

      // Mock: mientras no haya backend real, simulamos que el servidor
      // devolvió "ahora" como fecha de creación.
      const fechaServidorSimulada = new Date().toISOString();

      onPublicado({
        id: Date.now(),
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        url: url.trim() || null,
        fecha: fechaServidorSimulada, // en producción: datos.fecha
        comentarios: [],
      });
    } catch (error) {
      console.error("Error al crear la publicación:", error);
      setErrores({ general: "Error de conexión con el servidor. Inténtalo de nuevo." });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl my-auto max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-black text-brand-midnight mb-5">Crear publicación</h2>

        <form onSubmit={manejarSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              Título <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej. Recordatorio de examen"
              className={`w-full rounded-xl border px-4 py-2 text-sm text-brand-midnight focus:outline-none focus:ring-2 ${
                errores.titulo ? "border-status-error focus:ring-status-error/20" : "border-gray-300 focus:ring-brand-steel/20"
              }`}
            />
            {errores.titulo && <p className="text-status-error text-xs mt-1 font-semibold">{errores.titulo}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              Descripción <span className="text-red-400">*</span>
            </label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Escribe tu publicación..."
              rows={4}
              className={`w-full rounded-xl border px-4 py-2 text-sm text-brand-midnight focus:outline-none focus:ring-2 resize-none ${
                errores.descripcion ? "border-status-error focus:ring-status-error/20" : "border-gray-300 focus:ring-brand-steel/20"
              }`}
            />
            {errores.descripcion && <p className="text-status-error text-xs mt-1 font-semibold">{errores.descripcion}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              Enlace <span className="text-gray-400 font-medium normal-case">(opcional)</span>
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className={`w-full rounded-xl border px-4 py-2 text-sm text-brand-midnight focus:outline-none focus:ring-2 ${
                errores.url ? "border-status-error focus:ring-status-error/20" : "border-gray-300 focus:ring-brand-steel/20"
              }`}
            />
            {errores.url && <p className="text-status-error text-xs mt-1 font-semibold">{errores.url}</p>}
          </div>

          {errores.general && <p className="text-status-error text-xs font-bold">{errores.general}</p>}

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
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-brand-steel text-sm text-white hover:bg-brand-midnight disabled:bg-gray-400 font-bold transition shadow-sm"
            >
              {enviando ? "Publicando..." : "Publicar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}