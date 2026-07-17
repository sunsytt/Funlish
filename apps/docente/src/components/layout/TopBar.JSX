import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, ChevronRight, Menu } from "lucide-react";
import { useAuth } from "../../pages/Auth/AuthContext";

export default function TopBar({ breadcrumbs = [], onAbrirMenu }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [confirmando, setConfirmando] = useState(false);

  function manejarCerrarSesion() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="h-16 bg-brand-sidebar flex items-center justify-between px-4 sm:px-8 gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onAbrirMenu}
          className="lg:hidden text-white p-1 -ml-1 shrink-0"
          aria-label="Abrir menú"
        >
          <Menu size={22} />
        </button>

        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-sm min-w-0 overflow-hidden">
            {breadcrumbs.map((miga, indice) => {
              const esUltimo = indice === breadcrumbs.length - 1;
              const Elemento = miga.onClick ? "button" : "span";
              return (
                <span key={indice} className="flex items-center gap-2 min-w-0">
                  <Elemento
                    type={miga.onClick ? "button" : undefined}
                    onClick={miga.onClick}
                    className={`truncate ${
                      esUltimo ? "text-white font-semibold" : "text-white/60"
                    } ${miga.onClick ? "hover:text-white transition" : ""}`}
                  >
                    {miga.label}
                  </Elemento>
                  {!esUltimo && <ChevronRight size={14} className="text-white/30 shrink-0" />}
                </span>
              );
            })}
          </nav>
        )}
      </div>

      <button
        type="button"
        onClick={() => setConfirmando(true)}
        className="flex items-center gap-2 text-white hover:text-gray-300 transition shrink-0"
      >
        <span className="text-sm font-medium hidden sm:inline">Cerrar sesión</span>
        <LogOut size={18} />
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
    </header>
  );
}