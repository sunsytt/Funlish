import { ArrowLeft, MessageCircle, BookOpen, ClipboardList, User, X } from "lucide-react";
import logo from "../../assets/images/logo.png";
import { useCerrarMenuMovil } from "./SidebarMovilContext";

const MODULOS_NAV = [
  { id: "foro", label: "Foro", icono: MessageCircle },
  { id: "material", label: "Material", icono: BookOpen },
  { id: "actividades", label: "Actividades", icono: ClipboardList },
  { id: "perfil", label: "Alumnos", icono: User },
];

export default function SidebarGrupo({ moduloActivo, onCambiarModulo, onVolver }) {
  const cerrarMenu = useCerrarMenuMovil();

  function manejarCambiarModulo(id) {
    onCambiarModulo?.(id);
    cerrarMenu();
  }

  function manejarVolver() {
    onVolver?.();
    cerrarMenu();
  }

  return (
    <aside className="w-64 max-w-[80vw] h-full bg-brand-sidebar flex flex-col items-center py-8 relative">
      <button
        type="button"
        onClick={cerrarMenu}
        className="lg:hidden absolute top-4 right-4 text-white/70 hover:text-white transition"
        aria-label="Cerrar menú"
      >
        <X size={22} />
      </button>

      <img src={logo} alt="Funlish" className="w-36 mb-10" />

      <button
        type="button"
        onClick={manejarVolver}
        className="w-48 flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium mb-10 transition"
      >
        <ArrowLeft size={16} />
        Mis grupos
      </button>

      <nav className="flex flex-col gap-3 w-full items-center">
        {MODULOS_NAV.map(({ id, label, icono: Icono }) => {
          const activo = moduloActivo === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => manejarCambiarModulo(id)}
              aria-current={activo ? "page" : undefined}
              className={`w-48 h-12 rounded-full flex items-center gap-3 px-5 font-medium shadow-sm transition ${
                activo
                  ? "bg-button-DEFAULT text-white shadow-lg"
                  : "bg-teal-500/90 text-white hover:bg-teal-500"
              }`}
            >
              <Icono size={18} />
              {label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}