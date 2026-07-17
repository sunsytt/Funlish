import { useState } from "react";
import { grupoApi } from "../../services/grupoApi";

export default function EditarGrupoModal({
  docenteId,
  grupo,
  onCerrar,
  onEditado
}) {

  const [nombre, setNombre] = useState(grupo.nombre);

  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);



  async function manejarSubmit(evento) {

    evento.preventDefault();

    const nuevosErrores = {};


    if (!nombre.trim()) {
      nuevosErrores.nombre = "Campo incompleto";
    }



    if (Object.keys(nuevosErrores).length > 0) {

      setErrores(nuevosErrores);
      return;

    }



    setEnviando(true);
    setErrores({});



    /*
    try {

      await grupoApi.actualizar(
        docenteId,
        grupo.id,
        {
          nombre
        }
      );

      onEditado();


    } catch(error){

      const datosError = error.response?.data;

      setErrores({
        [datosError?.campo ?? "general"]:
        datosError?.mensaje ??
        "Ocurrió un error al actualizar"
      });


    } finally {

      setEnviando(false);

    }
    */


    // Simulación mientras conectas API
    setTimeout(() => {

      setEnviando(false);

      onEditado({
        ...grupo,
        nombre
      });

    },500);


  }





  return (

    <div
      className="
        fixed
        inset-0
        bg-black/40
        flex
        justify-center
        items-center
        z-50
      "
    >


      <div
        className="
          bg-white
          w-[420px]
          rounded-3xl
          shadow-2xl
          p-8
        "
      >


        {/* Título */}

        <h2
          className="
            text-3xl
            font-bold
            text-[#081F5C]
            text-center
            mb-8
          "
        >
          Editar grupo
        </h2>





        <form
          onSubmit={manejarSubmit}
          className="space-y-5"
        >



          {/* Nombre */}

          <div>

            <label
              className="
                block
                font-semibold
                text-gray-700
                mb-2
              "
            >
              Nombre
            </label>


            <input

              id="input-editar-nombre"

              value={nombre}

              onChange={(e)=>
                setNombre(e.target.value)
              }

              className="
                w-full
                border
                border-gray-300
                rounded-xl
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-[#6D63FF]
              "

            />


            {
              errores.nombre &&

              <p className="text-red-500 text-sm mt-1">
                *{errores.nombre}
              </p>

            }


          </div>








          {
            errores.general &&

            <p className="text-red-500 text-sm">
              *{errores.general}
            </p>

          }
          {/* Botones */}

          <div
            className="
              flex
              justify-end
              gap-3
              pt-5
            "
          >


            <button

              type="button"

              onClick={onCerrar}

              className="
                px-6
                py-3
                rounded-full
                border
                border-gray-300
                text-gray-600
                hover:bg-gray-100
              "

            >
              Cancelar

            </button>
            <button

              type="submit"

              disabled={enviando}

              className="px-6 py-3 rounded-full bg-[#6D63FF] text-white
                hover:bg-[#574DF5]
                disabled:opacity-50
              "

            >

              {
                enviando
                ? "Guardando..."
                : "Guardar"
              }


            </button>
          </div>
        </form>
      </div>
    </div>
  );
}