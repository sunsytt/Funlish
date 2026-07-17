export default function ConfirmarEliminarPublicacionModal({ publicacion, onCancelar, onConfirmar }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
        <h2 className="text-lg font-black text-brand-midnight mb-2">
          {publicacion?.titulo
            ? `¿Eliminar la publicación "${publicacion.titulo}"?`
            : "¿Eliminar esta publicación?"}
        </h2>
        <p className="text-sm text-gray-500 font-medium mb-6">
          Se eliminará junto con todos sus comentarios. Esta acción no se puede deshacer.
        </p>

        <div className="flex flex-col sm:flex-row justify-end gap-2">
          <button
            onClick={onCancelar}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-gray-300 text-sm text-gray-600 hover:bg-gray-100 font-bold transition"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirmar}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-red-500 text-sm text-white hover:bg-red-600 font-bold transition shadow-sm"
          >
            Sí, eliminar
          </button>
        </div>
      </div>
    </div>
  );
}