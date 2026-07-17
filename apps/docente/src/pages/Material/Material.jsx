import { useEffect, useState, useRef } from "react";
import CrearUnidadModal from "./CrearUnidadModal";
import EditarUnidadModal from "./EditarUnidadModal";
import ConfirmarEliminarUnidadModal from "./EliminarUnidadModal";
import VistaUnidadDetalle from "./VistaUnidadDetalle";
import { MoreVertical } from "lucide-react";

const UNIDADES_MOCK_POR_GRUPO = {
  1: [
    {
      id: 1,
      numeroUnidad: 1,
      nombre: "Verb To Be & Greetings",
      temas: [
        {
          id: 101,
          nombre: "Present Simple",
          descripcion: "Hablaremos sobre acciones habituales",
          materiales: [],
        },
        {
          id: 102,
          nombre: "Present Perfect",
          descripcion: "Hablaremos sobre experiencias pasadas",
          materiales: [],
        },
        {
          id: 103,
          nombre: "Present continuo",
          descripcion: "Aprende a diferenciar tus hábitos diarios de las acciones que haces en este preciso instante.",
          materiales: [
            { id: 1001, nombre: "Vocabulary_Help_Beatles.pdf", tipo: "documento" },
            { id: 1002, nombre: "Grammar_Rules.png", tipo: "imagen" },
            { id: 1003, nombre: "Explanation_Present.mp4", tipo: "video" },
            { id: 1004, nombre: "Listening_Conversation.mp3", tipo: "audio" },
          ],
        },
        { id: 104, nombre: "Past simple", descripcion: "", materiales: [] },
      ],
    },
    { id: 2, numeroUnidad: 2, nombre: "Daily Routines & Frequency Adverbs", temas: [] },
  ],
  2: [
    { id: 3, numeroUnidad: 1, nombre: "Numbers, Colors & Classroom Objects", temas: [] },
  ],
};

// `unidadActiva`/`onSeleccionarUnidad` y `temaActivo`/`onSeleccionarTema` son
// controlados por GrupoLayout.jsx — así el breadcrumb de arriba y lo que se
// ve aquí abajo nunca se desincronizan al navegar entre módulos del sidebar.
export default function Material({
  grupoId,
  unidadActiva,
  onSeleccionarUnidad,
  temaActivo,
  onSeleccionarTema,
}) {
  const [unidades, setUnidades] = useState([]);
  const [mostrarCrearUnidad, setMostrarCrearUnidad] = useState(false);

  const [menuAbiertoId, setMenuAbiertoId] = useState(null);
  const [unidadEnEdicion, setUnidadEnEdicion] = useState(null);
  const [unidadAEliminar, setUnidadAEliminar] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    setUnidades(UNIDADES_MOCK_POR_GRUPO[grupoId] ?? []);
    onSeleccionarUnidad?.(null);
  }, [grupoId]);

  useEffect(() => {
    function manejarClickFuera(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuAbiertoId(null);
      }
    }
    document.addEventListener("mousedown", manejarClickFuera);
    return () => document.removeEventListener("mousedown", manejarClickFuera);
  }, []);

  const siguienteNumeroUnidad =
    unidades.length > 0 ? Math.max(...unidades.map((u) => u.numeroUnidad)) + 1 : 1;

  function agregarNuevaUnidad(datosUnidad) {
    const nuevaUnidad = {
      id: Date.now(),
      numeroUnidad: siguienteNumeroUnidad,
      nombre: datosUnidad.nombre,
      temas: [],
    };
    setUnidades((prev) => [...prev, nuevaUnidad].sort((a, b) => a.numeroUnidad - b.numeroUnidad));
    setMostrarCrearUnidad(false);
  }

  function guardarCambiosUnidad(unidadActualizada) {
    setUnidades((actuales) =>
      actuales.map((u) => (u.id === unidadActualizada.id ? { ...u, ...unidadActualizada } : u))
    );
    // Si estás viendo justo la unidad que se editó, sincroniza también el
    // encabezado/breadcrumb con el nuevo nombre.
    if (unidadActiva?.id === unidadActualizada.id) {
      onSeleccionarUnidad?.({ ...unidadActiva, ...unidadActualizada });
    }
    setUnidadEnEdicion(null);
  }

  function eliminarUnidadConfirmada() {
    setUnidades((actuales) => actuales.filter((u) => u.id !== unidadAEliminar.id));
    if (unidadActiva?.id === unidadAEliminar.id) onSeleccionarUnidad?.(null);
    setUnidadAEliminar(null);
  }

  // VISTA DE DETALLE (dentro de una unidad)
  if (unidadActiva) {
    return (
      <VistaUnidadDetalle
        unidad={unidadActiva}
        temaActivo={temaActivo}
        onSeleccionarTema={onSeleccionarTema}
        onVolver={() => onSeleccionarUnidad?.(null)}
      />
    );
  }

  // VISTA DE CARPETAS (listado de unidades)
  return (
    <div className="animate-fadeIn w-full">
      <div className="flex flex-row justify-between items-center gap-3 mb-6">
        <h3 className="text-base md:text-lg font-black text-[#031B45]">Unidades</h3>
        <button
          onClick={() => setMostrarCrearUnidad(true)}
          className="bg-[#4E7CAD] text-white px-4 md:px-5 py-2 rounded-xl text-xs md:text-sm font-bold shadow-sm hover:bg-[#031B45] transition active:scale-95 cursor-pointer"
        >
          + Crear Unidad
        </button>
      </div>

      {unidades.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 p-6">
          <p className="text-gray-400 text-sm font-semibold">No hay unidades creadas aún.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {unidades.map((u) => (
            <div
              key={u.id}
              onClick={() => onSeleccionarUnidad?.(u)}
              className="bg-white border border-gray-200 rounded-[24px] p-5 flex flex-col justify-between aspect-[4/3] cursor-pointer hover:-translate-y-1 hover:shadow-lg transition-all group relative"
            >
              <div className="absolute -top-[10px] left-6 w-20 h-[10px] bg-[#B9D8E1] rounded-t-lg group-hover:bg-[#4E7CAD] transition-colors"></div>

              <div className="flex justify-between items-start mt-2">
                <h5 className="text-base font-black text-[#031B45]">Unidad {u.numeroUnidad}</h5>

                <div className="relative" ref={menuAbiertoId === u.id ? menuRef : null}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuAbiertoId((actual) => (actual === u.id ? null : u.id));
                    }}
                    className="text-gray-400 hover:text-[#031B45] hover:bg-gray-100 rounded-full p-1 transition cursor-pointer"
                  >
                    <MoreVertical size={18} />
                  </button>

                  {menuAbiertoId === u.id && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="absolute right-0 top-8 z-10 w-36 bg-white border border-gray-200 rounded-xl shadow-lg py-1 overflow-hidden"
                    >
                      <button
                        onClick={() => { setUnidadEnEdicion(u); setMenuAbiertoId(null); }}
                        className="w-full text-left px-4 py-2 text-xs font-bold text-[#031B45] hover:bg-gray-50 transition cursor-pointer"
                      >
                         Editar
                      </button>
                      <button
                        onClick={() => { setUnidadAEliminar(u); setMenuAbiertoId(null); }}
                        className="w-full text-left px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50 transition cursor-pointer"
                      >
                         Eliminar
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 flex-1">
                <p className="text-xs text-gray-500 font-medium line-clamp-2">{u.nombre}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {mostrarCrearUnidad && (
        <CrearUnidadModal
          numeroSugerido={siguienteNumeroUnidad}
          onCerrar={() => setMostrarCrearUnidad(false)}
          onCreado={agregarNuevaUnidad}
        />
      )}

      {unidadEnEdicion && (
        <EditarUnidadModal
          unidad={unidadEnEdicion}
          onCerrar={() => setUnidadEnEdicion(null)}
          onEditado={guardarCambiosUnidad}
        />
      )}

      {unidadAEliminar && (
        <ConfirmarEliminarUnidadModal
          unidad={unidadAEliminar}
          onCancelar={() => setUnidadAEliminar(null)}
          onConfirmar={eliminarUnidadConfirmada}
        />
      )}
    </div>
  );
}