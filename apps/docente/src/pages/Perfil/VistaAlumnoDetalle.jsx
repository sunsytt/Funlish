import { ArrowLeft, Star, Trophy, CheckCircle2, Hourglass } from "lucide-react";
import PerfilAlumnoHeader from "./PerfilAlumnoHeader";
import StatCardAlumno from "./StatCardAlumno";
import RendimientoPorTemaAlumno from "./RendimientoPorTemaAlumno";
import ActividadesMenorRendimientoAlumno from "./ActividadesMenorRendimientoAlumno";
import RankingGrupalAlumno from "./RankingGrupalAlumno";

export default function VistaAlumnoDetalle({ alumno, alumnos, onVolver }) {
  return (
    <div className="animate-fadeIn w-full">
      <button
        onClick={onVolver}
        className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-brand-midnight transition mb-4 sm:mb-5 cursor-pointer"
      >
        <ArrowLeft size={14} /> Volver a alumnos
      </button>

      <PerfilAlumnoHeader alumno={alumno} />

      {/* Stat cards: fila completa arriba, como en el diseño de tu compañera */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCardAlumno
          icon={Star}
          iconBg="bg-status-warning/15"
          iconColor="text-status-warning"
          label="Puntos acumulados"
          value={alumno.puntosAcumulados.toLocaleString()}
          valueColor="text-status-warning"
          footer={`+${alumno.puntosGanadosEstaSemana} esta semana`}
        />
        <StatCardAlumno
          icon={Trophy}
          iconBg="bg-brand-steel/15"
          iconColor="text-brand-steel"
          label="Posición en ranking"
          value={`#${alumno.posicionRanking}`}
          valueColor="text-brand-steel"
          footer={`de ${alumnos.length} alumnos`}
        />
        <StatCardAlumno
          icon={CheckCircle2}
          iconBg="bg-status-success/15"
          iconColor="text-status-success"
          label="Actividades completadas"
          value={alumno.actividadesCompletadas}
          valueColor="text-status-success"
          footer={`de ${alumno.actividadesTotales} totales`}
        />
        <StatCardAlumno
          icon={Hourglass}
          iconBg="bg-brand-salmon/20"
          iconColor="text-brand-salmon"
          label="Actividades pendientes"
          value={alumno.actividadesPendientes}
          valueColor="text-brand-salmon"
          footer={alumno.pendienteVenceHoy ? "próxima vence hoy" : null}
          footerColor="text-status-error"
        />
      </div>

      {/* Debajo: gráficas a la izquierda, ranking anclado arriba a la derecha */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <RendimientoPorTemaAlumno datos={alumno.rendimientoPorTema} />
          <ActividadesMenorRendimientoAlumno datos={alumno.actividadesMenorRendimiento} />
        </div>
        <div className="lg:sticky lg:top-6">
          <RankingGrupalAlumno alumnos={alumnos} alumnoActualId={alumno.id} />
        </div>
      </div>
    </div>
  );
}