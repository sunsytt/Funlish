import { Trash2, CheckCircle2 } from "lucide-react";

function campoClase(error) {
  return `w-full rounded-lg border-2 px-3 py-1.5 text-sm text-brand-midnight bg-white focus:outline-none focus:ring-2 mb-0.5 ${
    error ? "border-status-error focus:ring-status-error/20" : "border-gray-200 focus:ring-brand-glacier"
  }`;
}

const errorClase = "text-status-error text-[11px] -mt-1.5 mb-0.5 font-semibold";

export default function PreguntaTriviaCard({
  pregunta, index, errores = {}, permitirEliminar, onActualizarPregunta, onActualizarRespuesta, onEliminar,
}) {
  const listaCompleta = pregunta.respuestas.every((r) => r.texto.trim());

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3.5 md:p-4">
      <div className="flex justify-between items-center mb-2.5">
        <span className="text-[10px] font-black uppercase tracking-wider text-brand-steel bg-brand-glacier/30 px-2.5 py-0.5 rounded-full">
          Pregunta {index + 1}
        </span>
        {permitirEliminar && (
          <button type="button" onClick={() => onEliminar(pregunta.id)} className="text-gray-400 hover:text-status-error transition">
            <Trash2 size={16} />
          </button>
        )}
      </div>

      <label className="block text-xs font-bold text-brand-midnight mb-1">Enunciado</label>
      <input
        type="text"
        placeholder="Escribe el enunciado de la pregunta..."
        value={pregunta.enunciado}
        onChange={(e) => onActualizarPregunta(pregunta.id, { enunciado: e.target.value })}
        className={campoClase(errores.enunciado)}
      />
      {errores.enunciado && <p className={errorClase}>{errores.enunciado}</p>}

      <label className="block text-xs font-bold text-brand-midnight mb-1.5 mt-3">Respuestas</label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {pregunta.respuestas.map((respuesta, i) => {
          const esCorrecta = i === 0;
          return (
            <div
              key={respuesta.id}
              className={`flex items-center gap-2 rounded-lg border-2 px-2.5 py-1.5 transition ${
                esCorrecta ? "border-status-success bg-status-success/5" : "border-gray-200 bg-white"
              }`}
            >
              {esCorrecta ? (
                <CheckCircle2 size={16} className="shrink-0 text-status-success" />
              ) : (
                <span className="shrink-0 w-4 h-4 rounded-full border-2 border-gray-300" />
              )}
              <input
                type="text"
                placeholder={`Respuesta ${String.fromCharCode(65 + i)}`}
                value={respuesta.texto}
                onChange={(e) => onActualizarRespuesta(pregunta.id, respuesta.id, e.target.value)}
                className="flex-1 text-sm text-brand-midnight focus:outline-none bg-transparent min-w-0"
              />
            </div>
          );
        })}
      </div>
      {errores.respuestas && <p className={`${errorClase} mt-1.5`}>{errores.respuestas}</p>}

      <p className="text-[10px] font-semibold text-gray-400 mt-2 leading-relaxed">
        La primera respuesta (en verde) siempre es la correcta — el sistema la muestra en orden aleatorio al alumno.
      </p>

      {pregunta.enunciado.trim() && listaCompleta && (
        <div className="mt-3 rounded-lg border border-status-success/30 bg-status-success/5 px-3 py-2">
          <div className="flex items-center gap-1.5 mb-1.5">
            <CheckCircle2 size={12} className="text-status-success shrink-0" />
            <span className="text-[10px] font-black uppercase tracking-wide text-status-success">Vista previa completada</span>
          </div>
          <p className="text-xs font-bold text-brand-midnight mb-1.5">{pregunta.enunciado}</p>
          <div className="flex flex-wrap gap-1.5">
            {pregunta.respuestas.map((r, i) => (
              <span
                key={r.id}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                  i === 0
                    ? "bg-status-success/15 border-status-success/40 text-status-success"
                    : "bg-white border-gray-200 text-brand-midnight"
                }`}
              >
                {r.texto}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}