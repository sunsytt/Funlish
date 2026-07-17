import { useRef, useEffect } from "react";
import { Trash2, Info, CheckCircle2 } from "lucide-react";

function mezclarPalabras(oracion) {
  const palabras = oracion.trim().split(/\s+/).filter(Boolean);
  if (palabras.length < 2) return palabras;

  let semilla = 0;
  for (let i = 0; i < oracion.length; i++) {
    semilla = (semilla << 5) - semilla + oracion.charCodeAt(i);
    semilla |= 0;
  }
  semilla = Math.abs(semilla) || 1;

  const resultado = [...palabras];
  for (let i = resultado.length - 1; i > 0; i--) {
    semilla = (semilla * 9301 + 49297) % 233280;
    const j = Math.floor((semilla / 233280) * (i + 1));
    [resultado[i], resultado[j]] = [resultado[j], resultado[i]];
  }

  if (resultado.join(" ") === palabras.join(" ")) {
    [resultado[0], resultado[1]] = [resultado[1], resultado[0]];
  }

  return resultado;
}

function TextareaAutoAjustable({ value, onChange, placeholder, error }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  return (
    <textarea
      ref={ref}
      rows={1}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`w-full rounded-lg border-2 px-3 py-2 text-sm text-brand-midnight bg-white focus:outline-none focus:ring-2 resize-none overflow-hidden ${
        error ? "border-status-error focus:ring-status-error/20" : "border-gray-200 focus:ring-brand-glacier"
      }`}
    />
  );
}

export default function ScrambleQuestionCard({ pregunta, index, error, permitirEliminar, onActualizarPregunta, onEliminar }) {
  const contenido = pregunta.contenido || "";
  const esOracion = contenido.trim().split(/\s+/).filter(Boolean).length > 1;
  const palabrasDesordenadas = esOracion ? mezclarPalabras(contenido) : [];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3.5 md:p-4">
      <div className="flex justify-between items-center mb-2.5">
        <span className="text-[10px] font-black uppercase tracking-wider text-brand-steel bg-brand-glacier/30 px-2.5 py-0.5 rounded-full">
          Reto {index + 1}
        </span>
        {permitirEliminar && (
          <button type="button" onClick={() => onEliminar(pregunta.id)} className="text-gray-400 hover:text-status-error transition">
            <Trash2 size={16} />
          </button>
        )}
      </div>

      <label className="block text-xs font-bold text-brand-midnight mb-1">Contenido correcto</label>
      <TextareaAutoAjustable
        value={contenido}
        onChange={(e) => onActualizarPregunta(pregunta.id, { contenido: e.target.value })}
        placeholder="Escribe una palabra o una oración completa..."
        error={error}
      />
      {error && <p className="text-status-error text-[11px] mt-0.5 font-semibold">{error}</p>}

      <div className="flex items-start gap-1.5 mt-2 text-gray-400">
        <Info size={12} className="shrink-0 mt-0.5" />
        <p className="text-[10px] font-semibold leading-relaxed">
          El sistema detecta automáticamente si escribiste una palabra o una oración y la muestra desordenada al alumno.
        </p>
      </div>

      {palabrasDesordenadas.length > 0 && (
        <div className="mt-3 rounded-lg border border-status-success/30 bg-status-success/5 px-3 py-2">
          <div className="flex items-center gap-1.5 mb-1.5">
            <CheckCircle2 size={12} className="text-status-success shrink-0" />
            <span className="text-[10px] font-black uppercase tracking-wide text-status-success">Vista previa completada</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {palabrasDesordenadas.map((palabra, i) => (
              <span
                key={`${palabra}-${i}`}
                className="bg-white border border-status-success/40 text-brand-midnight text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm"
              >
                {palabra}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}