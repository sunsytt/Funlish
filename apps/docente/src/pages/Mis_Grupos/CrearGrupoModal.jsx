import { useEffect, useState } from "react";
import { grupoApi } from "../../services/grupoApi";

export default function CrearGrupoModal({ docenteId, onCerrar, onCreado }) {
  const [paso, setPaso] = useState("formulario"); // "formulario" | "exito"
  const [nombre, setNombre] = useState("");
  const [cuatrimestre, setCuatrimestre] = useState("");
  const [grupoLetra, setGrupoLetra] = useState("");
  const [codigoAcceso, setCodigoAcceso] = useState("");
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    /*grupoApi.obtenerCodigoSugerido()
      .then((datos) => setCodigoAcceso(datos.codigo))
      .catch(() => alert("No se pudo generar el código de acceso sugerido"));*/
      setCodigoAcceso("H32AGECJ");
  }, []);

  async function manejarSubmit(evento) {
    evento.preventDefault();
    const nuevosErrores = {};
    if (!nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio";
    if (!cuatrimestre) nuevosErrores.cuatrimestre = "Selecciona el cuatrimestre";
    if (!grupoLetra) nuevosErrores.grupoLetra = "Selecciona el grupo";
    if (Object.keys(nuevosErrores).length > 0) { setErrores(nuevosErrores); return; }

    setEnviando(true);
    setErrores({});
    
   /* try {
      await grupoApi.crearGrupo(docenteId, {
        nombre,
        cuatrimestre: Number(cuatrimestre),
        grupo: grupoLetra
      });
      onCreado();
    } catch (error) {
      const datosError = error.response?.data;
      setErrores({ 
        [datosError?.campo ?? "general"]: datosError?.mensaje ?? "Ocurrió un error inesperado" 
      });
    } finally {
      setEnviando(false);
    }*/
   setTimeout(() => {
     setEnviando(false);
     setPaso("exito");
   }, 500);
  }

  function copiarCodigo() {
    navigator.clipboard.writeText(codigoAcceso);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1500);
  }

  if (paso === "exito") {
    return (
      <div
        id="modal-grupo-creado"
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      >
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 text-center">

          <h2 className="text-2xl font-bold text-[#081F5C] mb-2">
            ¡Grupo creado exitosamente!
          </h2>

          <p className="text-gray-600 mb-6">
            Comparte este código con tus alumnos para que se unan al grupo.
          </p>

          <div className="bg-gray-100 rounded-xl py-4 px-6 mb-6">
            <span
              id="texto-codigo-generado"
              className="text-3xl font-bold tracking-widest text-[#6D63FF]"
            >
              {codigoAcceso}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={copiarCodigo}
              className="px-5 py-2 rounded-full bg-[#6D63FF] text-white hover:bg-[#574df5]"
            >
              {copiado ? "¡Copiado!" : "Copiar código"}
            </button>

            <button
              type="button"
              onClick={() => onCreado()}
              className="px-5 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100"
            >
              Listo
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
  <div
    id="modal-crear-grupo"
    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">

      <h2 className="text-2xl font-bold text-[#081F5C] mb-6 text-center">
        Crear un grupo
      </h2>

      <form onSubmit={manejarSubmit} className="space-y-4">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre
          </label>

          <input
            id="input-nombre-grupo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ingresa un nombre"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6D63FF]"
          />

          {errores.nombre && (
            <span className="text-red-500 text-sm">
              {errores.nombre}
            </span>
          )}
        </div>


        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cuatrimestre
          </label>

          <select
            id="select-cuatrimestre"
            value={cuatrimestre}
            onChange={(e) => setCuatrimestre(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          >
            <option value="">
              Selecciona el cuatrimestre
            </option>

            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>

          {errores.cuatrimestre && (
            <span className="text-red-500 text-sm">
              {errores.cuatrimestre}
            </span>
          )}
        </div>


        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Grupo
          </label>

          <select
            id="select-grupo-letra"
            value={grupoLetra}
            onChange={(e) => setGrupoLetra(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          >
            <option value="">
              Selecciona el grupo
            </option>

            {["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"].map((letra) => (
              <option key={letra} value={letra}>
                {letra}
              </option>
            ))}
          </select>

          {errores.grupoLetra && (
            <span className="text-red-500 text-sm">
              {errores.grupoLetra}
            </span>
          )}
        </div>


        {errores.general && (
          <span className="text-red-500 text-sm">
            {errores.general}
          </span>
        )}


        <div className="flex justify-end gap-3 pt-4">

          <button
            type="button"
            onClick={onCerrar}
            className="px-5 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100"
          >
            Cancelar
          </button>


          <button
            type="submit"
            disabled={enviando}
            className="px-5 py-2 rounded-full bg-[#6D63FF] text-white hover:bg-[#574df5] disabled:opacity-50"
          >
            {enviando ? "Creando..." : "Crear"}
          </button>

        </div>

      </form>

    </div>
  </div>
);
}