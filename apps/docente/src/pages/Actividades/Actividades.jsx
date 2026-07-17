import { useState } from "react";
import { Plus } from "lucide-react";
import CrearActividadModal from "./CrearActividadModal";
import ActividadCard from "./Actividadcard";
import ConfirmarEliminarActividadModal from "./ConfirmarEliminarActividadModal";
import ActividadDetalleModal from "./ActividadDetalleModal";
import { calcularEstadoActividad } from "./EstadoActividad";

const ACTIVIDADES_MOCK = [
  {
    id: 9001,
    titulo: "Quiz de Present Continuo",
    descripcion: "Repaso rápido de la estructura del presente continuo.",
    temaId: 103,
    temaNombre: "Present continuo",
    unidad: "Unidad 2",
    tipo: "trivia",
    duracion: 10,
    estado: "asignada",
    fechaInicio: "2026-07-20",
    horaInicio: "08:00",
    horaFin: "08:20",
    valorPorItem: 10,
    progreso: { alumnosAsignados: 25, alumnosCompletados: 18 },
    preguntas: [],
  },
  {
    id: 9002,
    titulo: "Ordena la oración",
    descripcion: "Practica el orden correcto de palabras en presente continuo.",
    temaId: 103,
    temaNombre: "Present continuo",
    unidad: "Unidad 2",
    tipo: "scramble",
    duracion: 8,
    estado: "borrador",
    valorPorItem: 10,
    preguntas: [],
  },
  {
    id: 9003,
    titulo: "Reading: My Daily Routine",
    descripcion: "Comprensión lectora sobre rutinas diarias en presente continuo.",
    temaId: 101,
    temaNombre: "Present Simple",
    unidad: "Unidad 1",
    tipo: "trivia",
    duracion: 20,
    estado: "asignada",
    fechaInicio: "2026-07-17",
    horaInicio: "08:00",
    horaFin: "08:20",
    valorPorItem: 10,
    progreso: { alumnosAsignados: 22, alumnosCompletados: 22 },
    preguntas: [],
  },
];

const FILTROS = [
  { valor: "en_proceso", etiqueta: "En proceso" },
  { valor: "asignada", etiqueta: "En curso" },
  { valor: "completada", etiqueta: "Completadas" },
];

export default function Actividades({ grupoId }) {
  const [actividades, setActividades] = useState(ACTIVIDADES_MOCK);
  const [modalConfig, setModalConfig] = useState(null);
  const [actividadAEliminar, setActividadAEliminar] = useState(null);
  const [actividadEnDetalle, setActividadEnDetalle] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  const [filtroActivo, setFiltroActivo] = useState(null); // null = todas

  function guardarActividad(actividadFinal) {
    setActividades((actuales) => {
      const yaExiste = actuales.some((a) => a.id === actividadFinal.id);
      return yaExiste
        ? actuales.map((a) => (a.id === actividadFinal.id ? actividadFinal : a))
        : [actividadFinal, ...actuales];
    });
    setModalConfig(null);
  }

  async function confirmarEliminar() {
    setEliminando(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setActividades((actuales) => actuales.filter((a) => a.id !== actividadAEliminar.id));
      setActividadAEliminar(null);
    } catch (error) {
      console.error("Error al eliminar la actividad:", error);
    } finally {
      setEliminando(false);
    }
  }

  const actividadesFiltradas = filtroActivo
    ? actividades.filter((a) => calcularEstadoActividad(a) === filtroActivo)
    : actividades;

  return (
    <div className="animate-fadeIn w-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div className="flex flex-wrap gap-2">
          {FILTROS.map((f) => {
            const activo = filtroActivo === f.valor;
            return (
              <button
                key={f.valor}
                onClick={() => setFiltroActivo(activo ? null : f.valor)}
                className={`text-xs font-bold px-4 py-2 rounded-full border transition cursor-pointer ${
                  activo
                    ? "bg-brand-steel text-white border-brand-steel"
                    : "bg-white text-brand-midnight border-gray-200 hover:border-brand-glacier"
                }`}
              >
                {f.etiqueta}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setModalConfig({})}
          className="flex items-center gap-1.5 bg-brand-steel text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:bg-brand-midnight transition active:scale-95 self-start sm:self-auto"
        >
          <Plus size={16} /> Crear actividad
        </button>
      </div>

      {actividadesFiltradas.length > 0 ? (
        <div className="flex flex-col gap-4 w-full">
          {actividadesFiltradas.map((actividad) => (
            <ActividadCard
              key={actividad.id}
              actividad={actividad}
              onEditar={(a) => setModalConfig({ actividadExistente: a })}
              onEliminar={(a) => setActividadAEliminar(a)}
              onVerDetalle={(a) => setActividadEnDetalle(a)}
            />
          ))}
        </div>
      ) : (
        <p className="text-xs font-bold text-gray-400 bg-white p-6 rounded-2xl border border-dashed border-gray-200 text-center w-full">
          No hay actividades en este filtro.
        </p>
      )}

      {modalConfig && (
        <CrearActividadModal
          actividadExistente={modalConfig.actividadExistente}
          onCerrar={() => setModalConfig(null)}
          onGuardado={guardarActividad}
        />
      )}

      {actividadAEliminar && (
        <ConfirmarEliminarActividadModal
          actividad={actividadAEliminar}
          enviando={eliminando}
          onConfirmar={confirmarEliminar}
          onCancelar={() => setActividadAEliminar(null)}
        />
      )}

      {actividadEnDetalle && (
        <ActividadDetalleModal
          actividad={actividadEnDetalle}
          onCerrar={() => setActividadEnDetalle(null)}
        />
      )}
    </div>
  );
}