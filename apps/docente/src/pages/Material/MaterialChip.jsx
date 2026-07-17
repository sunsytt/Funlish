import { useState, useRef, useEffect } from "react";
import { FileText, Image as ImageIcon, Video, Music, File, MoreVertical, Edit2, Trash2 } from "lucide-react";
import MaterialPreviewModal from "./MaterialPreviewModal";

const ESTILOS_POR_TIPO = {
  documento: { icono: FileText, bg: "bg-[#DCEBFB]", texto: "text-[#031B45]" },
  pdf: { icono: FileText, bg: "bg-[#DCEBFB]", texto: "text-[#031B45]" },
  imagen: { icono: ImageIcon, bg: "bg-[#FBEEDC]", texto: "text-[#031B45]" },
  video: { icono: Video, bg: "bg-[#E6E0FA]", texto: "text-[#031B45]" },
  audio: { icono: Music, bg: "bg-[#D9F2E6]", texto: "text-[#031B45]" },
  otro: { icono: File, bg: "bg-gray-100", texto: "text-[#031B45]" },
};

// onEditar/onEliminar son opcionales: si no se pasan, el chip se comporta
// igual que antes (solo abre la vista previa al hacer clic).
export default function MaterialChip({ material, className = "", onEditar, onEliminar }) {
  const [mostrarPreview, setMostrarPreview] = useState(false);
  const [mostrarMenu, setMostrarMenu] = useState(false);
  const menuRef = useRef(null);

  const estilo = ESTILOS_POR_TIPO[material.tipo] || ESTILOS_POR_TIPO.otro;
  const Icono = estilo.icono;
  const conAcciones = Boolean(onEditar || onEliminar);

  useEffect(() => {
    function manejarClicFuera(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMostrarMenu(false);
      }
    }
    document.addEventListener("mousedown", manejarClicFuera);
    return () => document.removeEventListener("mousedown", manejarClicFuera);
  }, []);

  return (
    <>
      <div className={`flex items-center ${estilo.bg} ${estilo.texto} rounded-xl pl-4 pr-2 py-2.5 text-xs font-bold w-full ${className}`}>
        <button
          type="button"
          onClick={() => setMostrarPreview(true)}
          className="flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer hover:brightness-95 transition"
        >
          <Icono size={15} className="shrink-0" />
          <span className="truncate">{material.nombre}</span>
        </button>

        {conAcciones && (
          <div className="relative shrink-0" ref={menuRef}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMostrarMenu((actual) => !actual);
              }}
              className="p-1.5 rounded-full hover:bg-black/10 transition cursor-pointer"
              aria-label="Opciones del material"
            >
              <MoreVertical size={15} />
            </button>

            {mostrarMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 top-8 z-20 w-32 bg-white border border-gray-100 rounded-xl shadow-lg py-1 overflow-hidden text-left"
              >
                {onEditar && (
                  <button
                    onClick={() => {
                      onEditar(material);
                      setMostrarMenu(false);
                    }}
                    className="w-full px-3 py-2 text-left text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition cursor-pointer"
                  >
                    <Edit2 size={13} className="text-gray-400" /> Editar
                  </button>
                )}
                {onEliminar && (
                  <button
                    onClick={() => {
                      onEliminar(material);
                      setMostrarMenu(false);
                    }}
                    className="w-full px-3 py-2 text-left text-xs font-bold text-red-500 hover:bg-red-50 flex items-center gap-2 transition cursor-pointer"
                  >
                    <Trash2 size={13} /> Eliminar
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {mostrarPreview && (
        <MaterialPreviewModal material={material} onCerrar={() => setMostrarPreview(false)} />
      )}
    </>
  );
}