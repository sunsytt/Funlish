import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../../pages/Auth/AuthContext";

export default function CerrarSesionButton({ className = "" }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [confirmando, setConfirmando] = useState(false);

  function manejarCerrarSesion() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setConfirmando(true)}
        className={`flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition ${className}`}
      >
        <LogOut size={16} />
        Cerrar sesión
      </button>

      {confirmando && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl text-center">
            <h2 className="text-lg font-black text-brand-midnight mb-2">¿Cerrar sesión?</h2>
            <p className="text-sm text-gray-500 font-medium mb-6">
              Tendrás que volver a iniciar sesión para continuar.
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setConfirmando(false)}
                className="px-5 py-2.5 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 font-bold transition"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={manejarCerrarSesion}
                className="px-6 py-2.5 rounded-full bg-status-error text-white hover:bg-red-600 font-bold transition"
              >
                Sí, cerrar sesión
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}