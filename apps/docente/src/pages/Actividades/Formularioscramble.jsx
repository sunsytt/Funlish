import { Plus } from "lucide-react";
import ScrambleQuestionCard from "./Scramblequestioncard";
import BotonesGuardarPublicar from "./Botonesguardarpublicar";

function campoClase(error) {
  return `w-full rounded-xl border-2 px-4 py-2 text-sm text-brand-midnight bg-white focus:outline-none focus:ring-2 ${
    error
      ? "border-status-error focus:ring-status-error/20"
      : "border-gray-200 focus:ring-brand-glacier"
  }`;
}

const errorClase = "text-status-error text-xs mt-1 font-semibold";

export default function FormularioScramble({
  enunciadoGeneral,
  setEnunciadoGeneral,
  valorPorItem,
  setValorPorItem,
  erroresGlobal = {},
  preguntas,
  erroresPreguntas,
  enviando,
  onActualizarPregunta,
  onAgregarPregunta,
  onEliminarPregunta,
  onGuardar,
  onCancelar,
}) {
  return (
    <>
      {/* Enunciado y puntos aplican a TODOS los retos — no van dentro de cada plantilla */}
      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 mb-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-brand-midnight mb-1.5">Enunciado general</label>
          <input
            type="text"
            placeholder="Ej. Ordena la oración correctamente"
            value={enunciadoGeneral}
            onChange={(e) => setEnunciadoGeneral(e.target.value)}
            className={campoClase(erroresGlobal.enunciadoGeneral)}
          />
          {erroresGlobal.enunciadoGeneral && (
            <p className={errorClase}>{erroresGlobal.enunciadoGeneral}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-midnight mb-1.5">Puntos por oración</label>
          <input
            type="number"
            min="1"
            value={valorPorItem}
            onChange={(e) => setValorPorItem(e.target.value)}
            className={campoClase(erroresGlobal.valorPorItem)}
          />
          {erroresGlobal.valorPorItem && <p className={errorClase}>{erroresGlobal.valorPorItem}</p>}
        </div>

        <p className="text-[11px] font-semibold text-gray-400 sm:col-span-2 -mt-1">
          Ambos valores aplican igual para todos los retos de esta actividad.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {preguntas.map((pregunta, index) => (
          <ScrambleQuestionCard
            key={pregunta.id}
            pregunta={pregunta}
            index={index}
            error={erroresPreguntas[index]}
            permitirEliminar={preguntas.length > 1}
            onActualizarPregunta={onActualizarPregunta}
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