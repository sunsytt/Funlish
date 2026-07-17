import { useState, useRef, useEffect, useMemo } from "react";
import { MoreVertical, Trash2, Search } from "lucide-react";

function iniciales(nombre) {
  return nombre.split(" ").slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

function FilaAlumno({ alumno, onSeleccionar, onEliminar }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function manejarClicFuera(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuAbierto(false);
    }
    document.addEventListener("mousedown", manejarClicFuera);
    return () => document.removeEventListener("mousedown", manejarClicFuera);
  }, []);

  return (
    <div
      onClick={() => onSeleccionar(alumno)}
      className="flex items-center gap-3 p-3 rounded-2xl hover:bg-[#F7F5F0] transition cursor-pointer group"
    >
      <div className="w-11 h-11 rounded-full bg-[#E3F6FC] text-[#031B45] font-black text-sm flex items-center justify-center shrink-0">
        {iniciales(alumno.nombre)}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-[#031B45] truncate">{alumno.nombre}</p>
        <p className="text-xs font-semibold text-gray-400">Promedio: {alumno.promedio}%</p>
      </div>

      <div className="relative shrink-0" ref={menuRef}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMenuAbierto((a) => !a);
          }}
          className="text-gray-300 hover:text-[#031B45] hover:bg-gray-100 rounded-full p-1.5 transition"
        >
          <MoreVertical size={17} />
        </button>

        {menuAbierto && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-8 z-20 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-1"
          >
            <button
              onClick={() => {
                onEliminar(alumno);
                setMenuAbierto(false);
              }}
              className="w-full flex items-center gap-2 px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50 transition"
            >
              <Trash2 size={13} /> Eliminar del grupo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TarjetaListaAlumnos({ alumnos, onSeleccionar, onEliminar }) {
  const [busqueda, setBusqueda] = useState("");

  const alumnosFiltrados = useMemo(
    () => alumnos.filter((a) => a.nombre.toLowerCase().includes(busqueda.toLowerCase())),
    [alumnos, busqueda]
  );

  return (
    <div className="bg-white rounded-[24px] p-5 border border-gray-100 shadow-xs">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h3 className="text-base font-black text-[#031B45]">Alumnos del grupo</h3>
        <span className="text-xs font-bold text-gray-400 shrink-0">{alumnos.length} en total</span>
      </div>

      <div className="relative mb-3">
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar alumno..."
          className="w-full bg-[#F7F5F0] rounded-full pl-10 pr-4 py-2.5 text-sm text-[#031B45] font-semibold focus:outline-none focus:ring-2 focus:ring-gray-200"
        />
        <Search className="absolute left-3.5 top-3 text-gray-400" size={16} />
      </div>

      <div className="flex flex-col divide-y divide-gray-50 max-h-[340px] overflow-y-auto pr-1">
        {alumnosFiltrados.length > 0 ? (
          alumnosFiltrados.map((alumno) => (
            <FilaAlumno
              key={alumno.id}
              alumno={alumno}
              onSeleccionar={onSeleccionar}
              onEliminar={onEliminar}
            />
          ))
        ) : (
          <p className="text-xs font-bold text-gray-400 text-center py-6">
            No se encontraron alumnos con ese nombre.
          </p>
        )}
      </div>
    </div>
  );
}