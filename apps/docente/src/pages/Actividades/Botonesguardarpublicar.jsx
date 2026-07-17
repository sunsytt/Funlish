export default function BotonesGuardarPublicar({ enviando, onGuardar, onCancelar }) {
  return (
    <div className="flex flex-col sm:flex-row justify-end gap-2 pt-4 mt-3 border-t border-gray-100">
      {onCancelar && (
        <button
          type="button"
          disabled={enviando}
          onClick={onCancelar}
          className="w-full sm:w-auto px-4 py-2 rounded-full border border-gray-300 text-xs text-gray-600 hover:bg-gray-100 disabled:opacity-50 font-bold transition order-3 sm:order-1"
        >
          Cancelar
        </button>
      )}
      <button
        type="button"
        disabled={enviando}
        onClick={() => onGuardar("borrador")}
        className="w-full sm:w-auto px-4 py-2 rounded-full border border-gray-300 text-xs text-gray-600 hover:bg-gray-100 disabled:opacity-50 font-bold transition order-2"
      >
        {enviando ? "Guardando..." : "Guardar borrador"}
      </button>
      <button
        type="button"
        disabled={enviando}
        onClick={() => onGuardar("publicado")}
        className="w-full sm:w-auto px-5 py-2 rounded-full bg-brand-steel text-xs text-white hover:bg-brand-midnight disabled:bg-gray-400 font-bold transition shadow-sm order-1 sm:order-3"
      >
        {enviando ? "Publicando..." : "Publicar actividad"}
      </button>
    </div>
  );
}