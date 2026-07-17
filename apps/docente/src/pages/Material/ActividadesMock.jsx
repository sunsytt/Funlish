// Mock compartido — cuando conectes la API real, esto se reemplaza por el
// fetch de actividades (filtrado por grupo o por tema según el caso).
export const ACTIVIDADES_MOCK = [
  {
    id: 9001,
    titulo: "Quiz de Present Continuo",
    descripcion: "Repaso rápido de la estructura del presente continuo.",
    temaId: 103,
    temaNombre: "Tema 3: Present continuo",
    tipo: "trivia",
    duracion: 10,
    estado: "asignada",
    progreso: { alumnosAsignados: 25, alumnosCompletados: 18 },
    preguntas: [],
  },
  {
    id: 9002,
    titulo: "Ordena la oración",
    descripcion: "Practica el orden correcto de palabras en presente continuo.",
    temaId: 103,
    temaNombre: "Tema 3: Present continuo",
    tipo: "scramble",
    duracion: 8,
    estado: "borrador",
    preguntas: [],
  },
];