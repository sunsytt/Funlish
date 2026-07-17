import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import PasoDatosGenerales, { TEMAS_DISPONIBLES } from "./Pasodatosgenerales";
import FormularioTrivia from "./Formulariotrivia";
import FormularioScramble from "./Formularioscramble";

function generarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

function crearPreguntaTriviaVacia() {
  return {
    id: generarId(),
    enunciado: "",
    respuestas: [
      { id: "a", texto: "" },
      { id: "b", texto: "" },
      { id: "c", texto: "" },
      { id: "d", texto: "" },
    ],
  };
}

function crearPreguntaScrambleVacia() {
  return { id: generarId(), contenido: "" };
}

function migrarPreguntasTrivia(preguntas = []) {
  if (!preguntas.length) return [crearPreguntaTriviaVacia()];
  return preguntas.map((p) => {
    const respuestas = p.respuestas || [];
    const correcta = respuestas.find((r) => r.id === p.correctaId) || respuestas[0];
    const resto = respuestas.filter((r) => r !== correcta);
    return {
      id: p.id,
      enunciado: p.enunciado || "",
      respuestas: [correcta, ...resto]
        .filter(Boolean)
        .slice(0, 4)
        .map((r, i) => ({ id: r?.id || String.fromCharCode(97 + i), texto: r?.texto || "" })),
    };
  });
}

function migrarPreguntasScramble(preguntas = []) {
  if (!preguntas.length) return [crearPreguntaScrambleVacia()];
  return preguntas.map((p) => ({ id: p.id, contenido: p.oracion || p.contenido || "" }));
}

export default function CrearActividadModal({ temaIdInicial, actividadExistente, onCerrar, onGuardado }) {
  const editando = Boolean(actividadExistente);

  const [paso, setPaso] = useState(1);
  const [enviando, setEnviando] = useState(false);

  const [titulo, setTitulo] = useState(actividadExistente?.titulo || "");
  const [descripcion, setDescripcion] = useState(actividadExistente?.descripcion || "");
  const [temaId, setTemaId] = useState(
    actividadExistente ? String(actividadExistente.temaId) : temaIdInicial ? String(temaIdInicial) : ""
  );
  const [tipo, setTipo] = useState(actividadExistente?.tipo || "");
  const [duracion, setDuracion] = useState(actividadExistente?.duracion ? String(actividadExistente.duracion) : "");
  const [fechaInicio, setFechaInicio] = useState(actividadExistente?.fechaInicio || "");
  const [fechaFin, setFechaFin] = useState(actividadExistente?.fechaFin || "");
  const [horaInicio, setHoraInicio] = useState(actividadExistente?.horaInicio || "");
  const [horaFin, setHoraFin] = useState(actividadExistente?.horaFin || "");
  const [erroresPaso1, setErroresPaso1] = useState({});

  const [valorPorItem, setValorPorItem] = useState(
    actividadExistente ? String(actividadExistente.valorPorItem ?? 10) : "10"
  );
  const [enunciadoGeneral, setEnunciadoGeneral] = useState(actividadExistente?.enunciadoGeneral || "");
  const [erroresGlobal, setErroresGlobal] = useState({});

  const [preguntasTrivia, setPreguntasTrivia] = useState(
    actividadExistente?.tipo === "trivia"
      ? migrarPreguntasTrivia(actividadExistente.preguntas)
      : [crearPreguntaTriviaVacia()]
  );
  const [erroresPreguntasTrivia, setErroresPreguntasTrivia] = useState({});

  const [preguntasScramble, setPreguntasScramble] = useState(
    actividadExistente?.tipo === "scramble"
      ? migrarPreguntasScramble(actividadExistente.preguntas)
      : [crearPreguntaScrambleVacia()]
  );
  const [erroresPreguntasScramble, setErroresPreguntasScramble] = useState({});

  function validarPaso1() {
    const errores = {};
    if (!titulo.trim() || titulo.trim().length < 3) errores.titulo = "El título debe tener al menos 3 caracteres.";
    if (!descripcion.trim()) errores.descripcion = "La descripción es obligatoria.";
    if (!temaId) errores.temaId = "Selecciona un tema.";
    if (!tipo) errores.tipo = "Selecciona un tipo de actividad.";
    if (!duracion || isNaN(duracion) || Number(duracion) <= 0) errores.duracion = "Duración inválida (en minutos).";
    if (!fechaInicio) errores.fechaInicio = "Selecciona la fecha de inicio.";
    if (!fechaFin) errores.fechaFin = "Selecciona la fecha final.";
    else if (fechaInicio && fechaFin < fechaInicio) errores.fechaFin = "No puede ser antes de la fecha de inicio.";
    if (!horaInicio) errores.horaInicio = "Selecciona la hora de inicio.";
    if (!horaFin) errores.horaFin = "Selecciona la hora final.";
    setErroresPaso1(errores);
    return Object.keys(errores).length === 0;
  }

  function manejarContinuar(e) {
    e.preventDefault();
    if (!validarPaso1()) return;
    setPaso(2);
  }

  function actualizarPreguntaTrivia(id, cambios) {
    setPreguntasTrivia((actuales) => actuales.map((p) => (p.id === id ? { ...p, ...cambios } : p)));
  }

  function actualizarRespuestaTrivia(preguntaId, respuestaId, texto) {
    setPreguntasTrivia((actuales) =>
      actuales.map((p) =>
        p.id === preguntaId
          ? { ...p, respuestas: p.respuestas.map((r) => (r.id === respuestaId ? { ...r, texto } : r)) }
          : p
      )
    );
  }

  function agregarPreguntaTrivia() {
    setPreguntasTrivia((actuales) => [...actuales, crearPreguntaTriviaVacia()]);
  }

  function eliminarPreguntaTrivia(id) {
    setPreguntasTrivia((actuales) => actuales.filter((p) => p.id !== id));
  }

  function validarPreguntasTrivia() {
    const errores = {};
    preguntasTrivia.forEach((p, index) => {
      const erroresPregunta = {};
      if (!p.enunciado.trim()) erroresPregunta.enunciado = "El enunciado es obligatorio.";
      if (p.respuestas.some((r) => !r.texto.trim())) erroresPregunta.respuestas = "Completa las 4 posibles respuestas.";
      if (Object.keys(erroresPregunta).length > 0) errores[index] = erroresPregunta;
    });
    setErroresPreguntasTrivia(errores);
    return Object.keys(errores).length === 0;
  }

  function actualizarPreguntaScramble(id, cambios) {
    setPreguntasScramble((actuales) => actuales.map((p) => (p.id === id ? { ...p, ...cambios } : p)));
  }

  function agregarPreguntaScramble() {
    setPreguntasScramble((actuales) => [...actuales, crearPreguntaScrambleVacia()]);
  }

  function eliminarPreguntaScramble(id) {
    setPreguntasScramble((actuales) => actuales.filter((p) => p.id !== id));
  }

  function validarPreguntasScramble() {
    const errores = {};
    preguntasScramble.forEach((p, index) => {
      const palabras = (p.contenido || "").trim().split(/\s+/).filter(Boolean);
      if (palabras.length === 0) errores[index] = "Escribe el contenido correcto de este reto.";
    });
    setErroresPreguntasScramble(errores);
    return Object.keys(errores).length === 0;
  }

  function validarConfiguracionGeneral() {
    const errores = {};
    if (!valorPorItem || isNaN(valorPorItem) || Number(valorPorItem) <= 0) errores.valorPorItem = "Asigna un valor mayor a 0.";
    if (tipo === "scramble" && !enunciadoGeneral.trim()) errores.enunciadoGeneral = "El enunciado general es obligatorio.";
    setErroresGlobal(errores);
    return Object.keys(errores).length === 0;
  }

  async function manejarGuardar(estadoDeseado) {
    if (estadoDeseado === "publicado") {
      const configuracionValida = validarConfiguracionGeneral();
      const preguntasValidas = tipo === "trivia" ? validarPreguntasTrivia() : validarPreguntasScramble();
      if (!configuracionValida || !preguntasValidas) return;
    }

    setEnviando(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));

      const estadoFinal = estadoDeseado === "publicado" ? "asignada" : "borrador";

      const actividadFinal = {
        id: actividadExistente?.id ?? Date.now(),
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        temaId: Number(temaId),
        temaNombre: TEMAS_DISPONIBLES.find((t) => t.id === Number(temaId))?.nombre,
        unidad: TEMAS_DISPONIBLES.find((t) => t.id === Number(temaId))?.unidad,
        tipo,
        duracion: Number(duracion),
        fechaInicio,
        fechaFin,
        horaInicio,
        horaFin,
        estado: estadoFinal,
        valorPorItem: Number(valorPorItem) || 0,
        enunciadoGeneral: tipo === "scramble" ? enunciadoGeneral.trim() : undefined,
        progreso:
          estadoFinal === "asignada"
            ? actividadExistente?.progreso ?? { alumnosAsignados: 25, alumnosCompletados: 0 }
            : undefined,
        preguntas: tipo === "trivia" ? preguntasTrivia : preguntasScramble,
      };

      onGuardado(actividadFinal);
    } catch (error) {
      console.error("Error al guardar la actividad:", error);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm overflow-y-auto">
      <div
        className={`w-full rounded-2xl bg-white shadow-2xl my-auto max-h-[88vh] overflow-y-auto transition-all ${
          paso === 1 ? "max-w-lg p-4 md:p-6" : "max-w-xl p-4 md:p-6"
        }`}
      >
        {paso === 1 && (
          <PasoDatosGenerales
            titulo={titulo}
            setTitulo={setTitulo}
            descripcion={descripcion}
            setDescripcion={setDescripcion}
            temaId={temaId}
            setTemaId={setTemaId}
            tipo={tipo}
            setTipo={setTipo}
            duracion={duracion}
            setDuracion={setDuracion}
            fechaInicio={fechaInicio}
            setFechaInicio={setFechaInicio}
            fechaFin={fechaFin}
            setFechaFin={setFechaFin}
            horaInicio={horaInicio}
            setHoraInicio={setHoraInicio}
            horaFin={horaFin}
            setHoraFin={setHoraFin}
            errores={erroresPaso1}
            onSubmit={manejarContinuar}
            onCerrar={onCerrar}
            tituloFormulario={editando ? "Editar actividad" : "Crea una actividad"}
          />
        )}

        {paso === 2 && (
          <>
            <button
              onClick={() => setPaso(1)}
              className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-brand-midnight transition mb-2"
            >
              <ArrowLeft size={13} /> Volver a datos generales
            </button>

            <h2 className="text-lg md:text-xl font-black text-brand-midnight mb-0.5">
              Crear actividad {tipo === "trivia" ? "Trivia" : "Scramble"}
            </h2>
            <p className="text-[11px] font-bold text-gray-400 mb-3">
              El sistema organiza todo automáticamente — tú solo escribe el contenido correcto.
            </p>

            {tipo === "trivia" && (
              <FormularioTrivia
                valorPorItem={valorPorItem}
                setValorPorItem={setValorPorItem}
                errorValor={erroresGlobal.valorPorItem}
                preguntas={preguntasTrivia}
                erroresPreguntas={erroresPreguntasTrivia}
                enviando={enviando}
                onActualizarPregunta={actualizarPreguntaTrivia}
                onActualizarRespuesta={actualizarRespuestaTrivia}
                onAgregarPregunta={agregarPreguntaTrivia}
                onEliminarPregunta={eliminarPreguntaTrivia}
                onGuardar={manejarGuardar}
                onCancelar={onCerrar}
              />
            )}

            {tipo === "scramble" && (
              <FormularioScramble
                enunciadoGeneral={enunciadoGeneral}
                setEnunciadoGeneral={setEnunciadoGeneral}
                valorPorItem={valorPorItem}
                setValorPorItem={setValorPorItem}
                erroresGlobal={erroresGlobal}
                preguntas={preguntasScramble}
                erroresPreguntas={erroresPreguntasScramble}
                enviando={enviando}
                onActualizarPregunta={actualizarPreguntaScramble}
                onAgregarPregunta={agregarPreguntaScramble}
                onEliminarPregunta={eliminarPreguntaScramble}
                onGuardar={manejarGuardar}
                onCancelar={onCerrar}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}