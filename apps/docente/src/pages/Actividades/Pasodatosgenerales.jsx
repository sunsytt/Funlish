import { PencilLine, Shuffle, Calendar, Clock } from "lucide-react";

const TEMAS_DISPONIBLES = [
  { id: 101, nombre: "Present Simple", unidad: "Unidad 1" },
  { id: 102, nombre: "Present perfect", unidad: "Unidad 1" },
  { id: 103, nombre: "Present continuo", unidad: "Unidad 2" },
  { id: 104, nombre: "Past simple", unidad: "Unidad 2" },
];

const TIPOS_ACTIVIDAD = [
  { valor: "trivia", etiqueta: "Trivia", descripcion: "Preguntas de opción múltiple", icono: PencilLine },
  { valor: "scramble", etiqueta: "Scramble", descripcion: "Ordenar palabras u oraciones", icono: Shuffle },
];

function campoClase(error) {
  return `w-full rounded-lg border-2 px-3 py-1.5 text-sm text-brand-midnight bg-white focus:outline-none focus:ring-2 transition ${
    error ? "border-status-error focus:ring-status-error/20" : "border-gray-200 focus:ring-brand-glacier"
  }`;
}

const errorClase = "text-status-error text-[11px] mt-0.5 font-semibold";

export default function PasoDatosGenerales({
  titulo, setTitulo, descripcion, setDescripcion, temaId, setTemaId, tipo, setTipo,
  duracion, setDuracion, fechaInicio, setFechaInicio, fechaFin, setFechaFin,
  horaInicio, setHoraInicio, horaFin, setHoraFin, errores, onSubmit, onCerrar,
  tituloFormulario = "Crea una actividad",
}) {
  return (
    <>
      <h2 className="text-lg font-black text-brand-midnight mb-0.5">{tituloFormulario}</h2>
      <p className="text-xs text-gray-400 font-semibold mb-4">
        Completa estos datos y en el siguiente paso generamos la plantilla por ti.
      </p>

      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <div>
          <label className="block text-xs font-bold text-brand-midnight mb-1">Título</label>
          <input
            type="text"
            placeholder="Ej. Quiz de Present Simple"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className={campoClase(errores.titulo)}
          />
          {errores.titulo && <p className={errorClase}>{errores.titulo}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-midnight mb-1">Descripción</label>
          <textarea
            rows={1}
            placeholder="Breve descripción de la actividad..."
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className={`${campoClase(errores.descripcion)} resize-none min-h-[38px]`}
          />
          {errores.descripcion && <p className={errorClase}>{errores.descripcion}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-brand-midnight mb-1">Tema</label>
            <select
              value={temaId}
              onChange={(e) => setTemaId(e.target.value)}
              className={`${campoClase(errores.temaId)} ${temaId ? "text-brand-midnight" : "text-gray-400"}`}
            >
              <option value="">Selecciona...</option>
              {TEMAS_DISPONIBLES.map((t) => (
                <option key={t.id} value={t.id}>{t.unidad}: {t.nombre}</option>
              ))}
            </select>
            {errores.temaId && <p className={errorClase}>{errores.temaId}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-midnight mb-1">Duración (min)</label>
            <input
              type="number"
              min="1"
              placeholder="Ej. 10"
              value={duracion}
              onChange={(e) => setDuracion(e.target.value)}
              className={campoClase(errores.duracion)}
            />
            {errores.duracion && <p className={errorClase}>{errores.duracion}</p>}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-midnight mb-1.5">Tipo de actividad</label>
          <div className="grid grid-cols-2 gap-2">
            {TIPOS_ACTIVIDAD.map(({ valor, etiqueta, descripcion: desc, icono: Icono }) => {
              const seleccionado = tipo === valor;
              return (
                <button
                  key={valor}
                  type="button"
                  onClick={() => setTipo(valor)}
                  className={`text-left rounded-xl border-2 p-2.5 transition ${
                    seleccionado ? "border-brand-steel bg-brand-glacier/25" : "border-gray-200 hover:border-brand-glacier"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center mb-1.5 ${
                      seleccionado ? "bg-brand-steel text-white" : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Icono size={14} />
                  </div>
                  <p className="text-xs font-black text-brand-midnight">{etiqueta}</p>
                  <p className="text-[10px] font-semibold text-gray-400">{desc}</p>
                </button>
              );
            })}
          </div>
          {errores.tipo && <p className={errorClase}>{errores.tipo}</p>}
        </div>

        <div>
          <span className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-2">
            Programación
          </span>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="block text-xs font-bold text-brand-midnight mb-1">Fecha inicio</label>
              <div className="relative">
                <Calendar size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  type="date"
                  value={fechaInicio}
                  onChange={(e) => setFechaInicio(e.target.value)}
                  className={`${campoClase(errores.fechaInicio)} pl-8`}
                />
              </div>
              {errores.fechaInicio && <p className={errorClase}>{errores.fechaInicio}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-midnight mb-1">Fecha final</label>
              <div className="relative">
                <Calendar size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  type="date"
                  value={fechaFin}
                  onChange={(e) => setFechaFin(e.target.value)}
                  className={`${campoClase(errores.fechaFin)} pl-8`}
                />
              </div>
              {errores.fechaFin && <p className={errorClase}>{errores.fechaFin}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-brand-midnight mb-1">Hora inicio</label>
              <div className="relative">
                <Clock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  type="time"
                  value={horaInicio}
                  onChange={(e) => setHoraInicio(e.target.value)}
                  className={`${campoClase(errores.horaInicio)} pl-8`}
                />
              </div>
              {errores.horaInicio && <p className={errorClase}>{errores.horaInicio}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-midnight mb-1">Hora final</label>
              <div className="relative">
                <Clock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  type="time"
                  value={horaFin}
                  onChange={(e) => setHoraFin(e.target.value)}
                  className={`${campoClase(errores.horaFin)} pl-8`}
                />
              </div>
              {errores.horaFin && <p className={errorClase}>{errores.horaFin}</p>}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 mt-1 border-t border-gray-100">
          <button
            type="button"
            onClick={onCerrar}
            className="px-4 py-2 rounded-full border border-gray-300 text-xs text-gray-600 hover:bg-gray-100 font-bold transition"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-full bg-brand-steel text-xs text-white hover:bg-brand-midnight font-bold transition shadow-sm"
          >
            Continuar
          </button>
        </div>
      </form>
    </>
  );
}

export { TEMAS_DISPONIBLES };