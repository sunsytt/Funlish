import mascota from "../../assets/images/mascota.png";

/**
 * Mascota del conejito de Funlish.
 * Reutilizable en cualquier módulo (Mis Grupos, Foro, Alumnos, Material, Actividades).
 *
 * Uso: <Mascota className="w-28 h-auto" />
 */
export default function Mascota({ className = "w-28 h-auto" }) {
  return <img src={mascota} alt="Mascota Funlish" className={className} />;
}