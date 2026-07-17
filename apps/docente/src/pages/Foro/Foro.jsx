import { useState } from "react";
import { PlusCircle } from "lucide-react";
import PublicacionCard from "./PublicacionCard";
import CrearPublicacionModal from "./CrearPublicacionModal";
import EditarPublicacionModal from "./EditarPublicacionModal";
import ConfirmarEliminarPublicacionModal from "./ConfirmarEliminarPublicacionModal";
import PublicacionExitosaModal from "./PublicacionExitosaModal";
import InfoGrupoCard from "./InfoGrupoCard";
import RankingCard from "./RankingCard";

const RANKING_MOCK = [
  { id: 1, nombre: "Arturo Perez", xp: 3799 },
  { id: 2, nombre: "Teresa Lopez", xp: 1864 },
  { id: 3, nombre: "Eduardo C.", xp: 511 },
  { id: 4, nombre: "Milena Acuña", xp: 189 },
  { id: 5, nombre: "Ninive Ramos", xp: 49 },
];

const PUBLICACIONES_MOCK = [
  {
    id: 1,
    titulo: "Recordatorio de examen",
    descripcion: "Recuerden que el próximo lunes tenemos examen de Present Simple. Repasen el material de la Unidad 1.",
    url: null,
    fecha: "2026-07-10T10:00:00",
    comentarios: [
      {
        id: 1,
        autorNombre: "Ana López",
        esDocente: false,
        texto: "¿El examen es oral o escrito?",
        fecha: "2026-07-10T10:15:00",
      },
    ],
  },
];

export default function Foro({ grupoActivo }) {
  const [publicaciones, setPublicaciones] = useState(PUBLICACIONES_MOCK);
  const [mostrarCrear, setMostrarCrear] = useState(false);
  const [mostrarExito, setMostrarExito] = useState(false);
  const [publicacionEnEdicion, setPublicacionEnEdicion] = useState(null);
  const [publicacionAEliminar, setPublicacionAEliminar] = useState(null);

  const nombreDocente = grupoActivo?.docente || "Profra. Viviana Berenice";

  function manejarPublicado(nuevaPublicacion) {
    setPublicaciones((actuales) => [nuevaPublicacion, ...actuales]);
    setMostrarCrear(false);
    setMostrarExito(true);
  }

  function guardarCambiosPublicacion(publicacionActualizada) {
    setPublicaciones((actuales) =>
      actuales.map((p) => (p.id === publicacionActualizada.id ? publicacionActualizada : p))
    );
    setPublicacionEnEdicion(null);
  }

  function confirmarEliminarPublicacion() {
    setPublicaciones((actuales) => actuales.filter((p) => p.id !== publicacionAEliminar.id));
    setPublicacionAEliminar(null);
  }

  function enviarComentario(publicacionId, texto) {
    setPublicaciones((actuales) =>
      actuales.map((p) =>
        p.id === publicacionId
          ? {
              ...p,
              comentarios: [
                ...p.comentarios,
                {
                  id: Date.now(),
                  autorNombre: nombreDocente,
                  esDocente: true,
                  texto,
                  fecha: new Date().toISOString(), // en producción: fecha que devuelva el backend
                },
              ],
            }
          : p
      )
    );
  }

  function eliminarComentario(publicacionId, comentarioId) {
    setPublicaciones((actuales) =>
      actuales.map((p) =>
        p.id === publicacionId
          ? { ...p, comentarios: p.comentarios.filter((c) => c.id !== comentarioId) }
          : p
      )
    );
  }

  return (
    <div className="animate-fadeIn w-full flex flex-col lg:flex-row gap-6 items-start">

      <div className="flex-1 w-full min-w-0 flex flex-col gap-4">
        <button
          onClick={() => setMostrarCrear(true)}
          className="inline-flex items-center gap-2 bg-brand-steel hover:bg-brand-midnight text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition self-start"
        >
          <PlusCircle size={16} />
          Crear publicación
        </button>

        {publicaciones.map((p) => (
          <PublicacionCard
            key={p.id}
            publicacion={p}
            onEnviarComentario={enviarComentario}
            onEliminarComentario={eliminarComentario}
            onEditar={setPublicacionEnEdicion}
            onEliminar={setPublicacionAEliminar}
          />
        ))}
      </div>

      <div className="w-full lg:w-[300px] shrink-0 flex flex-col gap-4 lg:sticky lg:top-6">
        <InfoGrupoCard
          nombreGrupo={grupoActivo?.nombre || "Grupo sin nombre"}
          cuatrimestre={grupoActivo?.cuatrimestre ?? 6}
          docente={nombreDocente}
          totalAlumnos={grupoActivo?.totalAlumnos ?? 24}
        />
        <RankingCard alumnos={RANKING_MOCK} />
      </div>

      {mostrarCrear && (
        <CrearPublicacionModal
          onCerrar={() => setMostrarCrear(false)}
          onPublicado={manejarPublicado}
        />
      )}

      {mostrarExito && (
        <PublicacionExitosaModal onCerrar={() => setMostrarExito(false)} />
      )}

      {publicacionEnEdicion && (
        <EditarPublicacionModal
          publicacion={publicacionEnEdicion}
          onCerrar={() => setPublicacionEnEdicion(null)}
          onEditado={guardarCambiosPublicacion}
        />
      )}

      {publicacionAEliminar && (
        <ConfirmarEliminarPublicacionModal
          publicacion={publicacionAEliminar}
          onCancelar={() => setPublicacionAEliminar(null)}
          onConfirmar={confirmarEliminarPublicacion}
        />
      )}
    </div>
  );
}