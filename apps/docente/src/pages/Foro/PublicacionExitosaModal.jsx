import { CheckCircle2 } from "lucide-react";

export default function PublicacionExitosaModal({ onCerrar }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-full bg-status-success/15 text-status-success flex items-center justify-center mb-4">
          <CheckCircle2 size={28} />
        </div>

        <h2 className="text-lg font-black text-brand-midnight mb-1">Publicación exitosa</h2>
        <p className="text-sm font-semibold text-gray-500 mb-6">
          Tu publicación ya está visible para tus alumnos.
        </p>

        <button
          onClick={onCerrar}
          className="w-full px-6 py-2.5 rounded-full bg-brand-steel text-sm text-white hover:bg-brand-midnight font-bold transition shadow-sm"
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}