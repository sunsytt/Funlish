import { Users, X } from "lucide-react";
import logo from "../../assets/images/logo.png";
import { useCerrarMenuMovil } from "./SidebarMovilContext";

export default function Sidebar() {
  const cerrarMenu = useCerrarMenuMovil();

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

      <img src={logo} alt="Funlish" className="w-36 mb-20" />
      <button className="w-48 h-12 bg-button-DEFAULT rounded-full flex items-center justify-center gap-3 text-white font-medium shadow-lg">
        <Users size={18} />
        Mis grupos
      </button>
    </aside>
  );
}