import { useState, useEffect, useRef } from "react";
import { ChevronDown, MessageCircle, Trash2, Send, User, MoreVertical } from "lucide-react";
import AdjuntoChip from "./AdjuntoChip";
import ConfirmarEliminarComentarioModal from "./ConfirmarEliminarComentarioModal";

function formatearTiempoRelativo(fechaIso) {
  const fecha = new Date(fechaIso);
  const ahora = new Date();
  const diffSeg = Math.floor((ahora - fecha) / 1000);
  const diffMin = Math.floor(diffSeg / 60);
  const diffHoras = Math.floor(diffMin / 60);
  const diffDias = Math.floor(diffHoras / 24);

  if (diffSeg < 60) return "Hace un momento";
  if (diffMin < 60) return `Hace ${diffMin} min`;
  if (diffHoras < 24) return `Hace ${diffHoras} h`;
  if (diffDias === 1) return "Ayer";
  if (diffDias < 7) return `Hace ${diffDias} días`;

  return fecha.toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" });
}

export default function PublicacionCard({
  publicacion,
  onEnviarComentario,
  onEliminarComentario,
  onEditar,
  onEliminar,
}) {
  const [expandido, setExpandido] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [comentarioAEliminar, setComentarioAEliminar] = useState(null);
  const [mostrarMenu, setMostrarMenu] = useState(false);
  const [, forzarActualizacion] = useState(0);
  const comentarios = publicacion.comentarios || [];
  const menuRef = useRef(null);

  // Refresca "hace X min" tanto de la publicación como de cada comentario
  // cada minuto, sin volver a pedir nada al backend.
  useEffect(() => {
    const intervalo = setInterval(() => forzarActualizacion((n) => n + 1), 60000);
    return () => clearInterval(intervalo);
  }, []);

  useEffect(() => {
    function manejarClicFuera(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMostrarMenu(false);
      }
    }
    document.addEventListener("mousedown", manejarClicFuera);
    return () => document.removeEventListener("mousedown", manejarClicFuera);
  }, []);

  function manejarEnviar(e) {
    e.preventDefault();
    if (!mensaje.trim()) return;
    onEnviarComentario(publicacion.id, mensaje.trim());
    setMensaje("");
  }

  function confirmarEliminarComentario() {
    onEliminarComentario(publicacion.id, comentarioAEliminar.id);
    setComentarioAEliminar(null);
  }

  return (
    <div className="bg-white rounded-[24px] border border-gray-100 shadow-xs overflow-hidden w-full">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h4 className="text-base font-black text-brand-midnight leading-tight min-w-0 break-words">
            {publicacion.titulo}
          </h4>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-black text-gray-400 whitespace-nowrap">
              {formatearTiempoRelativo(publicacion.fecha)}
            </span>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMostrarMenu((a) => !a)}
                className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-brand-midnight transition cursor-pointer"
              >
                <MoreVertical size={16} />
              </button>

              {mostrarMenu && (
                <div className="absolute right-0 mt-1 w-36 bg-white border border-gray-100 rounded-xl shadow-xl z-30 py-1.5">
                  <button
                    onClick={() => {
                      onEditar(publicacion);
                      setMostrarMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Editar
                  </button>
                  <hr className="border-gray-100 my-1" />
                  <button
                    onClick={() => {
                      onEliminar(publicacion);
                      setMostrarMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-bold text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    Eliminar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-700 font-medium leading-relaxed whitespace-pre-line mb-3">
          {publicacion.descripcion}
        </p>

        {publicacion.url && (
          <div className="mb-3">
            <AdjuntoChip url={publicacion.url} />
          </div>
        )}

        <button
          onClick={() => setExpandido((a) => !a)}
          className="flex items-center gap-1.5 text-xs font-black text-brand-steel hover:text-brand-midnight transition cursor-pointer"
        >
          <MessageCircle size={14} />
          {comentarios.length} comentario{comentarios.length === 1 ? "" : "s"}
          <ChevronDown size={14} className={`transition-transform duration-200 ${expandido ? "rotate-180" : ""}`} />
        </button>
      </div>

      {expandido && (
        <div className="border-t border-gray-100 bg-brand-bgApp/40 px-5 py-4 flex flex-col gap-3">
          {comentarios.length > 0 ? (
            comentarios.map((c) => (
              <div key={c.id} className="flex items-start gap-3 group">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    c.esDocente ? "bg-brand-steel text-white" : "bg-brand-glacier/60 text-brand-midnight"
                  }`}
                >
                  <User size={14} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-xs font-black text-brand-midnight">{c.autorNombre}</p>
                    {c.esDocente && (
                      <span className="text-[9px] font-black uppercase text-brand-steel bg-brand-glacier/30 px-2 py-0.5 rounded-full">
                        Docente
                      </span>
                    )}
                    {c.fecha && (
                      <span className="text-[10px] font-semibold text-gray-400">
                        {formatearTiempoRelativo(c.fecha)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 font-medium leading-relaxed">{c.texto}</p>
                </div>

                {!c.esDocente && (
                  <button
                    onClick={() => setComentarioAEliminar(c)}
                    className="text-black opacity-0 group-hover:opacity-100 hover:text-gray-600 transition shrink-0"
                    title="Eliminar comentario"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))
          ) : (
            <p className="text-xs font-bold text-gray-400 text-center py-2">Todavía no hay comentarios.</p>
          )}

          <form onSubmit={manejarEnviar} className="flex items-center gap-2 pt-2 border-t border-gray-100 mt-1">
            <input
              type="text"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Escribe un mensaje..."
              className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-xs text-brand-midnight focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
            <button
              type="submit"
              disabled={!mensaje.trim()}
              className="w-9 h-9 rounded-full bg-brand-steel hover:bg-brand-midnight disabled:bg-gray-300 text-white flex items-center justify-center transition shrink-0"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      {comentarioAEliminar && (
        <ConfirmarEliminarComentarioModal
          nombreAutor={comentarioAEliminar.autorNombre}
          onCancelar={() => setComentarioAEliminar(null)}
          onConfirmar={confirmarEliminarComentario}
        />
      )}
    </div>
  );
}