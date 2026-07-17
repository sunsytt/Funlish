import { useState } from "react";
import { TrendingUp, Users, CheckCircle2, Clock } from "lucide-react";
import KpiCard from "./KpiCard";
import TarjetaTemasMenorRendimiento from "./TarjetaTemasMenorRendimiento";
import TarjetaRendimientoPorActividad from "./TarjetaRendimientoPorActividad";
import TarjetaListaAlumnos from "./TarjetaListaAlumnos";
import VistaAlumnoDetalle from "./VistaAlumnoDetalle";
import ConfirmarEliminarAlumnoModal from "./ConfirmarEliminarAlumnoModal";

const DATOS_GRUPO_MOCK = {
  promedioGeneral: 78,
  actividadesCompletadas: 156,
  actividadesPendientes: 12,
  temasMenorRendimiento: [
    { nombre: "Present Perfect", promedio: 52, maximo: 100 },
    { nombre: "Past Continuous", promedio: 61, maximo: 100 },
    { nombre: "Modal Verbs", promedio: 64, maximo: 100 },
    { nombre: "Conditionals", promedio: 68, maximo: 100 },
  ],
  rendimientoPorActividad: [
    { tipo: "Trivia", promedio: 82 },
    { tipo: "Scramble", promedio: 74 },
  ],
  alumnos: [
    {
      id: 1,
      nombre: "Ana López",
      matricula: "2024-ENG-0102",
      correo: "ana.lopez@funlish.edu.mx",
      estado: "activa",
      promedio: 88,
      puntosAcumulados: 3120,
      puntosGanadosEstaSemana: 95,
      posicionRanking: 2,
      actividadesCompletadas: 21,
      actividadesTotales: 24,
      actividadesPendientes: 3,
      pendienteVenceHoy: false,
      habilidades: [
        { nombre: "Writing", xp: 357 },
        { nombre: "Reading", xp: 277 },
        { nombre: "Listening", xp: 497 },
        { nombre: "Speaking", xp: 300 },
      ],
      rendimientoPorTema: [
        { tema: "Present Simple", porcentaje: 92 },
        { tema: "Present Perfect", porcentaje: 80 },
        { tema: "Present continuo", porcentaje: 74 },
        { tema: "Past simple", porcentaje: 68 },
      ],
      actividadesMenorRendimiento: [
        { titulo: "Scramble Warm-up", porcentaje: 45, tipo: "scramble" },
        { titulo: "Present Perfect Quiz", porcentaje: 58, tipo: "trivia" },
        { titulo: "Irregular Verbs", porcentaje: 63, tipo: "scramble" },
        { titulo: "Pronunciation Trivia", porcentaje: 70, tipo: "trivia" },
      ],
    },
    {
      id: 2,
      nombre: "Carlos Méndez",
      matricula: "2024-ENG-0215",
      correo: "carlos.mendez@funlish.edu.mx",
      estado: "activa",
      promedio: 74,
      puntosAcumulados: 2340,
      puntosGanadosEstaSemana: 80,
      posicionRanking: 4,
      actividadesCompletadas: 18,
      actividadesTotales: 24,
      actividadesPendientes: 6,
      pendienteVenceHoy: true,
      habilidades: [
        { nombre: "Writing", xp: 210 },
        { nombre: "Reading", xp: 340 },
        { nombre: "Listening", xp: 190 },
        { nombre: "Speaking", xp: 260 },
      ],
      rendimientoPorTema: [
        { tema: "Present Simple", porcentaje: 85 },
        { tema: "Present Perfect", porcentaje: 70 },
        { tema: "Present continuo", porcentaje: 60 },
        { tema: "Past simple", porcentaje: 55 },
      ],
      actividadesMenorRendimiento: [
        { titulo: "Scramble Warm-up", porcentaje: 40, tipo: "scramble" },
        { titulo: "Present Perfect Quiz", porcentaje: 50, tipo: "trivia" },
        { titulo: "Irregular Verbs", porcentaje: 55, tipo: "scramble" },
        { titulo: "Pronunciation Trivia", porcentaje: 62, tipo: "trivia" },
      ],
    },
    {
      id: 3,
      nombre: "Sofía Ramírez",
      matricula: "2024-ENG-0330",
      correo: "sofia.ramirez@funlish.edu.mx",
      estado: "activa",
      promedio: 91,
      puntosAcumulados: 3799,
      puntosGanadosEstaSemana: 120,
      posicionRanking: 1,
      actividadesCompletadas: 23,
      actividadesTotales: 24,
      actividadesPendientes: 1,
      pendienteVenceHoy: false,
      habilidades: [
        { nombre: "Writing", xp: 420 },
        { nombre: "Reading", xp: 380 },
        { nombre: "Listening", xp: 450 },
        { nombre: "Speaking", xp: 400 },
      ],
      rendimientoPorTema: [
        { tema: "Present Simple", porcentaje: 96 },
        { tema: "Present Perfect", porcentaje: 90 },
        { tema: "Present continuo", porcentaje: 88 },
        { tema: "Past simple", porcentaje: 82 },
      ],
      actividadesMenorRendimiento: [
        { titulo: "Scramble Warm-up", porcentaje: 70, tipo: "scramble" },
        { titulo: "Present Perfect Quiz", porcentaje: 75, tipo: "trivia" },
        { titulo: "Irregular Verbs", porcentaje: 78, tipo: "scramble" },
        { titulo: "Pronunciation Trivia", porcentaje: 84, tipo: "trivia" },
      ],
    },
    {
      id: 4,
      nombre: "Diego Torres",
      matricula: "2024-ENG-0441",
      correo: "diego.torres@funlish.edu.mx",
      estado: "inactiva",
      promedio: 65,
      puntosAcumulados: 1005,
      puntosGanadosEstaSemana: 20,
      posicionRanking: 5,
      actividadesCompletadas: 12,
      actividadesTotales: 24,
      actividadesPendientes: 8,
      pendienteVenceHoy: false,
      habilidades: [
        { nombre: "Writing", xp: 150 },
        { nombre: "Reading", xp: 220 },
        { nombre: "Listening", xp: 180 },
        { nombre: "Speaking", xp: 140 },
      ],
      rendimientoPorTema: [
        { tema: "Present Simple", porcentaje: 70 },
        { tema: "Present Perfect", porcentaje: 58 },
        { tema: "Present continuo", porcentaje: 50 },
        { tema: "Past simple", porcentaje: 45 },
      ],
      actividadesMenorRendimiento: [
        { titulo: "Scramble Warm-up", porcentaje: 30, tipo: "scramble" },
        { titulo: "Present Perfect Quiz", porcentaje: 38, tipo: "trivia" },
        { titulo: "Irregular Verbs", porcentaje: 42, tipo: "scramble" },
        { titulo: "Pronunciation Trivia", porcentaje: 48, tipo: "trivia" },
      ],
    },
  ],
};

export default function Perfil({ grupoId }) {
  const [alumnos, setAlumnos] = useState(DATOS_GRUPO_MOCK.alumnos);
  const [alumnoSeleccionado, setAlumnoSeleccionado] = useState(null);
  const [alumnoAEliminar, setAlumnoAEliminar] = useState(null);
  const datos = DATOS_GRUPO_MOCK;

  function confirmarEliminarAlumno() {
    setAlumnos((actuales) => actuales.filter((a) => a.id !== alumnoAEliminar.id));
    setAlumnoAEliminar(null);
  }

  if (alumnoSeleccionado) {
    return (
      <VistaAlumnoDetalle
        alumno={alumnoSeleccionado}
        alumnos={alumnos}
        onVolver={() => setAlumnoSeleccionado(null)}
      />
    );
  }

  return (
    <div className="animate-fadeIn w-full flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard icono={TrendingUp} label="Promedio general del grupo" valor={`${datos.promedioGeneral}%`} colorIcono="#4E7CAD" bgIcono="#E3F6FC" />
        <KpiCard icono={Users} label="Total de alumnos" valor={alumnos.length} colorIcono="#7C3AED" bgIcono="#EDE7FB" />
        <KpiCard icono={CheckCircle2} label="Actividades completadas" valor={datos.actividadesCompletadas} colorIcono="#2DD4BF" bgIcono="#DCFAF3" />
        <KpiCard icono={Clock} label="Actividades pendientes" valor={datos.actividadesPendientes} colorIcono="#F5A623" bgIcono="#FBEEDC" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TarjetaTemasMenorRendimiento temas={datos.temasMenorRendimiento} />
        <TarjetaRendimientoPorActividad datos={datos.rendimientoPorActividad} />
      </div>

      <TarjetaListaAlumnos alumnos={alumnos} onSeleccionar={setAlumnoSeleccionado} onEliminar={setAlumnoAEliminar} />

      {alumnoAEliminar && (
        <ConfirmarEliminarAlumnoModal
          alumno={alumnoAEliminar}
          onCancelar={() => setAlumnoAEliminar(null)}
          onConfirmar={confirmarEliminarAlumno}
        />
      )}
    </div>
  );
}