import { FileText, Plus } from "lucide-react";
import MaterialChip from "./MaterialChip";

export default function VistaTemaDetalle({ tema, onAgregarMaterial, onEditarMaterial, onEliminarMaterial }) {
  const materiales = tema.materiales || [];

  return (
    <div className="animate-fadeIn w-full">
      <div className="bg-white rounded-[24px] border border-gray-100 shadow-xs p-5 md:p-6">

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-1">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-[#E3F6FC] text-[#031B45] flex items-center justify-center shrink-0">
              <FileText size={20} />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-black text-[#031B45] truncate">{tema.nombre}</h2>
              <p className="text-xs font-bold text-gray-400">
                {materiales.length} Archivo{materiales.length === 1 ? "" : "s"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
            <span className="text-[10px] font-bold text-gray-400 hidden sm:inline whitespace-nowrap">
              Publicado: {tema.fechaPublicacion || "20 jun 2026"}
            </span>
            <button
              onClick={() => onAgregarMaterial(tema)}
              className="flex items-center gap-1.5 bg-[#4E7CAD] hover:bg-[#031B45] text-white text-xs font-black px-4 py-2.5 rounded-xl transition cursor-pointer shrink-0"
            >
              <Plus size={14} /> Agregar material
            </button>
          </div>
        </div>

        {tema.descripcion && (
          <p className="text-sm font-semibold text-gray-500 mt-3 mb-4 leading-relaxed">
            {tema.descripcion}
          </p>
        )}

        <div className="border-t border-gray-100 pt-4">
          {materiales.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {materiales.map((m) => (
                <MaterialChip
                  key={m.id}
                  material={m}
                  onEditar={onEditarMaterial}
                  onEliminar={onEliminarMaterial}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-[#F7F5F0] rounded-2xl border border-dashed border-gray-200">
              <p className="text-xs font-bold text-gray-400">
                Este tema todavía no tiene materiales. ¡Agrega el primero!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}