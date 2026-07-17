import { Plus } from "lucide-react";
import PreguntaTriviaCard from "./Preguntatriviacard";
import BotonesGuardarPublicar from "./Botonesguardarpublicar";

export default function FormularioTrivia({
  valorPorItem,
  setValorPorItem,
  errorValor,
  preguntas,
  erroresPreguntas,
  enviando,
  onActualizarPregunta,
  onActualizarRespuesta,
  onAgregarPregunta,
  onEliminarPregunta,
  onGuardar,
  onCancelar,
}) {
  return (
    <>
      {/* Configuración compartida por TODAS las preguntas — vive fuera de cada plantilla */}
      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 mb-5 max-w-xs">
        <label className="block text-xs font-bold text-brand-midnight mb-1.5">Valor por pregunta</label>
        <input
          type="number"
          min="1"
          value={valorPorItem}
          onChange={(e) => setValorPorItem(e.target.value)}
          className={`w-full rounded-xl border-2 px-4 py-2 text-sm text-brand-midnight bg-white focus:outline-none focus:ring-2 ${
            errorValor
              ? "border-status-error focus:ring-status-error/20"
              : "border-gray-200 focus:ring-brand-glacier"
          }`}
        />
        {errorValor && <p className="text-status-error text-xs mt-1 font-semibold">{errorValor}</p>}
        <p className="text-[11px] font-semibold text-gray-400 mt-1.5">
          Se aplica igual a todas las preguntas de esta actividad.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {preguntas.map((pregunta, index) => (
          <PreguntaTriviaCard
            key={pregunta.id}
            pregunta={pregunta}
            index={index}
            errores={erroresPreguntas[index] || {}}
            permitirEliminar={preguntas.length > 1}
            onActualizarPregunta={onActualizarPregunta}
            onActualizarRespuesta={onActualizarRespuesta}
            onEliminar={onEliminarPregunta}
          />
        ))}

        <button
          type="button"
          onClick={onAgregarPregunta}
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-glacier text-brand-steel hover:border-brand-steel hover:bg-brand-glacier/20 py-3 text-sm font-bold transition"
        >
          <Plus size={16} /> Agregar otro reto
        </button>
      </div>

      <BotonesGuardarPublicar enviando={enviando} onGuardar={onGuardar} onCancelar={onCancelar} />
    </>
  );
}