import { useState, useEffect, useRef } from "react";
import { MoreVertical, Edit2, Trash2 } from "lucide-react";
import MaterialChip from "./MaterialChip";

export default function TemaCard({ tema, index, onEditar, onEliminar, onVerMaterial, onEditarMaterial, onEliminarMaterial }) {
  const [mostrarMenu, setMostrarMenu] = useState(false);
  const [expandido, setExpandido] = useState(false);
  const menuRef = useRef(null);

  const numeroFormateado = String(index + 1).padStart(2, "0");
  const materiales = tema.materiales || [];

  useEffect(() => {
    function manejarClicFuera(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMostrarMenu(false);
      }
    }
    document.addEventListener("mousedown", manejarClicFuera);
    return () => document.removeEventListener("mousedown", manejarClicFuera);
  }, []);

  return (
    <div className="w-full bg-white rounded-[24px] shadow-xs border border-gray-100 hover:shadow-md transition-all duration-200 overflow-hidden">

      <div
        onClick={() => setExpandido((a) => !a)}
        className="p-5 flex items-center justify-between cursor-pointer"
      >
        <div className="flex items-center gap-4 flex-1 mr-4 min-w-0">
          <div className="w-12 h-12 rounded-full bg-[#E3F6FC] text-[#031B45] font-black text-base flex items-center justify-center shrink-0">
            {numeroFormateado}
          </div>

          <div className="flex flex-col gap-0.5 min-w-0">
            <h4 className="text-base font-black text-[#031B45] tracking-tight truncate">
              {tema.nombre}
            </h4>
            {tema.descripcion && (
              <p className="text-xs font-semibold text-gray-500 line-clamp-1">
                {tema.descripcion}
              </p>
            )}
          </div>
        </div>

        <div className="relative shrink-0" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMostrarMenu(!mostrarMenu);
            }}
            className="p-2 rounded-full hover:bg-gray-50 text-gray-400 hover:text-[#031B45] transition-colors cursor-pointer"
          >
            <MoreVertical size={18} />
          </button>

          {mostrarMenu && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 mt-1 w-36 bg-white border border-gray-100 rounded-xl shadow-xl z-30 py-1.5"
            >
              <button
                onClick={() => { onEditar(tema); setMostrarMenu(false); }}
                className="w-full px-4 py-2 text-left text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Edit2 size={13} className="text-gray-400" /> Editar tema
              </button>
              <hr className="border-gray-100 my-1" />
              <button
                onClick={() => { onEliminar(tema); setMostrarMenu(false); }}
                className="w-full px-4 py-2 text-left text-xs font-bold text-red-500 hover:bg-red-50 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Trash2 size={13} /> Eliminar
              </button>
            </div>
          )}
        </div>
      </div>

      {expandido && (
        <div className="px-5 pb-5 -mt-1 animate-fadeIn flex flex-col gap-3">
          {materiales.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {materiales.map((m) => (
                <MaterialChip
                  key={m.id}
                  material={m}
                  onEditar={onEditarMaterial ? (material) => onEditarMaterial(tema, material) : undefined}
                  onEliminar={onEliminarMaterial ? (material) => onEliminarMaterial(tema, material) : undefined}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#F7F5F0] rounded-2xl p-4 text-center">
              <span className="text-xs font-bold text-gray-400">Aún no hay materiales</span>
            </div>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onVerMaterial(tema);
            }}
            className="self-start text-xs font-black text-[#7C3AED] hover:text-[#5B21B6] transition cursor-pointer"
          >
            Ver material
          </button>
        </div>
      )}
    </div>
  );
}