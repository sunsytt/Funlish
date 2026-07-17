// EstadoActividad.jsx
// Estados visibles de una actividad, desde la perspectiva del docente:
// - "en_proceso": el docente todavía la está preparando (antes "borrador").
// - "asignada": ya se publicó, está dentro de su ventana de tiempo y los
//   alumnos la tienen disponible, pero no todos la han completado.
// - "completada": TODOS los alumnos la terminaron, O ya pasó su fecha/hora
//   final (lo que ocurra primero se cierra automáticamente).
//
// TODO (integración con backend — hablar con Rin):
// Este cálculo de "ya venció" (yaVencio) hoy corre 100% en el navegador,
// comparando la hora local del usuario contra fechaFin/horaFin. Eso está bien
// mientras usamos datos mock, pero es solo una simulación visual: el campo
// `estado` real en la base de datos NO se actualiza solo, se queda como
// "asignada" para siempre a menos que alguien lo edite manualmente.
//
// Cuando el backend esté conectado, la fuente de verdad del estado
// "completada" debe vivir en el servidor (ej. un job programado en Java que
// revise fechaFin/horaFin y actualice el campo `estado`, o una validación en
// el endpoint que devuelve las actividades). El frontend debería entonces
// solo LEER el `estado` que manda el backend, en vez de calcularlo aquí.
// Motivo: si dos personas tienen la hora de su dispositivo distinta (o mal
// configurada), verían estados distintos para la misma actividad; y un
// alumno técnicamente podría seguir enviando respuestas después del cierre
// si el backend nunca se entera de que ya venció.
//
// Por ahora dejamos yaVencio() como fallback en frontend para que el diseño
// se vea completo sin depender de Rin, pero no debe ser la versión final.
function yaVencio(actividad) {
  if (!actividad.fechaFin || !actividad.horaFin) return false;
  const cierre = new Date(`${actividad.fechaFin}T${actividad.horaFin}`);
  return !isNaN(cierre.getTime()) && new Date() >= cierre;
}

export function calcularEstadoActividad(actividad) {
  if (actividad.estado === "borrador") return "en_proceso";

  const { alumnosAsignados = 0, alumnosCompletados = 0 } = actividad.progreso || {};
  const todosCompletaron = alumnosAsignados > 0 && alumnosCompletados >= alumnosAsignados;

  if (todosCompletaron || yaVencio(actividad)) return "completada";
  return "asignada";
}

export const ESTILOS_ESTADO = {
  en_proceso: { texto: "En proceso", clases: "bg-gray-100 text-gray-500" },
  asignada: { texto: "En curso", clases: "bg-blue-100 text-blue-700" },
  completada: { texto: "Completada", clases: "bg-status-success/15 text-status-success" },
};