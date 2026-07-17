import { useEffect, useState } from "react";
import { MoreVertical, Plus, Users } from "lucide-react";
import { grupoApi } from "../../services/grupoApi";
import CrearGrupoModal from "./CrearGrupoModal";
import EditarGrupoModal from "./EditarGrupoModal";
import GrupoLayout from "../DetalleGrupo/GrupoLayout";
import PageLayout from "../../components/layout/PageLayout";
import ModuleBanner from "../../components/common/ModuleBanner";

const DOCENTE_ID = 1;

// Colores permitidos para las cards, tomados de la paleta "Cards aleatorias"
// definida en index.css. Se ciclan en orden según la posición del grupo.
const COLORES_CARD = [
  "var(--color-cardColor-lavender)",
  "var(--color-brand-salmon)",
  "var(--color-cardColor-celeste)",
  "var(--color-cardColor-mint)",
];

function ConfirmarEliminarModal({ grupo, onCancelar, onConfirmar, eliminando }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 text-center">
        <h2 className="text-2xl font-bold text-brand-midnight mb-3">
          ¿Estás segura de eliminar {grupo.nombre}?
        </h2>

        <p className="text-gray-600 mb-1">
          Se eliminará el grupo junto con todo su contenido: alumnos, materiales, actividades y foro.
        </p>

        <p className="text-status-error font-semibold mb-6">
          Esta acción no se puede deshacer.
        </p>

        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={onCancelar}
            disabled={eliminando}
            className="px-6 py-2.5 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={onConfirmar}
            disabled={eliminando}
            className="px-6 py-2.5 rounded-full bg-status-error text-white hover:bg-red-600 disabled:opacity-50"
          >
            {eliminando ? "Eliminando..." : "Sí, eliminar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MisGrupos() {
  const [grupos, setGrupos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mostrarCrear, setMostrarCrear] = useState(false);
  const [grupoEnEdicion, setGrupoEnEdicion] = useState(null);
  const [menuAbiertoId, setMenuAbiertoId] = useState(null);
  const [grupoAEliminar, setGrupoAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  // Grupo seleccionado para "entrar" a su detalle (foro, alumnos, material, actividades).
  // Mientras tenga valor, se muestra GrupoLayout en vez de la cuadrícula de grupos.
  const [grupoActivo, setGrupoActivo] = useState(null);

  useEffect(() => {
    cargarGrupos();
  }, []);

  async function cargarGrupos() {
    try {
      setCargando(true);
      //const datos = await grupoApi.listarPorDocente(DOCENTE_ID);
      const datos = [
        { id: 1, nombre: "Inglés 6C", cuatrimestre: 6, numeroUnidades: 5, codigoAcceso: "H32AGECJ", numeroAlumnos: 23 },
        { id: 2, nombre: "Inglés 3A", cuatrimestre: 3, numeroUnidades: 3, codigoAcceso: "P91XTZLQ", numeroAlumnos: 15 }
      ];
      setGrupos(datos);
    } catch (error) {
      console.error("Error al cargar los grupos:", error);
    } finally {
      setCargando(false);
    }
  }

  async function confirmarEliminar() {
    if (!grupoAEliminar) return;
    setEliminando(true);
    /*try {
      await grupoApi.eliminar(DOCENTE_ID, grupoAEliminar.id);
      await cargarGrupos();
    } catch (error) {
      alert("No se pudo eliminar el grupo");
    } finally {
      setEliminando(false);
      setGrupoAEliminar(null);
    }*/
    setTimeout(() => {
      setGrupos((actuales) => actuales.filter((g) => g.id !== grupoAEliminar.id));
      setEliminando(false);
      setGrupoAEliminar(null);
    }, 500);
  }

  if (cargando) return <p>Cargando grupos...</p>;

  // Si hay un grupo seleccionado, mostramos su detalle (foro/alumnos/material/actividades)
  // en vez de la cuadrícula. GrupoLayout ya trae su propio PageLayout, así que no se anida.
  if (grupoActivo) {
    return (
      <GrupoLayout
        grupoActivo={grupoActivo}
        onVolver={() => setGrupoActivo(null)}
      />
    );
  }

  return (
    <PageLayout>
      <div className="px-10 py-8">
        <ModuleBanner
          title="Mis grupos"
          subtitle="¡Bienvenida Viviana! Enseña de una manera divertida y organizada."
          icon={Users}
        />

        {grupos.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-16">
            <p className="text-brand-midnight font-semibold mb-6">
              Aún no tienes grupos creados.
            </p>
            <button
              id="boton-crear-grupo-vacio"
              onClick={() => setMostrarCrear(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-button-DEFAULT text-white font-medium hover:bg-button-hover transition"
            >
              <Plus size={18} />
              Crear un grupo
            </button>
          </div>
        ) : (
          <div
            id="grid-grupos"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {grupos.map((grupo, indice) => (
              <div
                key={grupo.id}
                role="button"
                tabIndex={0}
                onClick={() => setGrupoActivo(grupo)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setGrupoActivo(grupo);
                }}
                className="relative rounded-3xl p-6 min-h-[170px] flex flex-col justify-between shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition"
                style={{
                  background: `radial-gradient(circle at center, ${COLORES_CARD[indice % COLORES_CARD.length]}, white 75%)`,
                }}
              >
                <div className="flex items-start justify-between">
                  <h2 className="text-xl font-bold text-brand-midnight pr-2">
                    {grupo.nombre}
                  </h2>

                  <button
                    onClick={(evento) => {
                      // Evita que el clic en el menú también dispare la entrada al grupo.
                      evento.stopPropagation();
                      setMenuAbiertoId(
                        menuAbiertoId === grupo.id ? null : grupo.id
                      );
                    }}
                    className="text-brand-midnight/70 hover:text-brand-midnight hover:bg-black/5 rounded-lg p-1 transition shrink-0"
                  >
                    <MoreVertical size={18} />
                  </button>

                  {menuAbiertoId === grupo.id && (
                    <div
                      onClick={(evento) => evento.stopPropagation()}
                      className="absolute top-11 right-4 bg-white rounded-xl shadow-lg overflow-hidden z-10"
                    >
                      <button
                        onClick={(evento) => {
                          evento.stopPropagation();
                          setGrupoEnEdicion(grupo);
                          setMenuAbiertoId(null);
                        }}
                        className="block w-full text-left px-5 py-2.5 text-sm text-brand-midnight hover:bg-brand-bgApp"
                      >
                        Editar
                      </button>

                      <button
                        onClick={(evento) => {
                          evento.stopPropagation();
                          setGrupoAEliminar(grupo);
                          setMenuAbiertoId(null);
                        }}
                        className="block w-full text-left px-5 py-2.5 text-sm text-status-error hover:bg-brand-bgApp"
                      >
                        Eliminar
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold text-brand-midnight/80">
                    Unidades: {grupo.numeroUnidades}
                  </p>
                  <p className="text-sm font-semibold text-brand-midnight/80">
                    Código: {grupo.codigoAcceso}
                  </p>
                </div>

                <span className="self-start mt-4 bg-brand-sidebar text-white text-xs font-bold tracking-wide px-4 py-1.5 rounded-full">
                  {grupo.numeroAlumnos} ALUMNOS
                </span>
              </div>
            ))}

            <button
              id="card-crear-grupo"
              onClick={() => setMostrarCrear(true)}
              className="rounded-3xl min-h-[170px] bg-gradient-to-br from-white to-neutral-inactive/40 border border-neutral-inactive flex flex-col items-center justify-center gap-3 hover:-translate-y-0.5 hover:shadow-md transition"
            >
              <span className="w-10 h-10 rounded-full border-2 border-brand-midnight flex items-center justify-center text-brand-midnight">
                <Plus size={20} />
              </span>
              <span className="text-brand-midnight font-semibold">
                Crear un grupo
              </span>
            </button>
          </div>
        )}

        {mostrarCrear && (
          <CrearGrupoModal
            docenteId={DOCENTE_ID}
            onCerrar={() => setMostrarCrear(false)}
            onCreado={() => {
              setMostrarCrear(false);
              cargarGrupos();
            }}
          />
        )}

        {grupoEnEdicion && (
          <EditarGrupoModal
            docenteId={DOCENTE_ID}
            grupo={grupoEnEdicion}
            onCerrar={() => setGrupoEnEdicion(null)}
            onEditado={(grupoActualizado) => {
              setGrupoEnEdicion(null);
              // Actualizamos solo el grupo editado en memoria; si volviéramos a
              // llamar cargarGrupos() se perdería el cambio porque los datos
              // simulados son fijos. Así el nombre queda sincronizado si luego
              // el docente entra al grupo.
              setGrupos((actuales) =>
                actuales.map((g) =>
                  g.id === grupoActualizado.id ? { ...g, ...grupoActualizado } : g
                )
              );
            }}
          />
        )}

        {grupoAEliminar && (
          <ConfirmarEliminarModal
            grupo={grupoAEliminar}
            eliminando={eliminando}
            onCancelar={() => setGrupoAEliminar(null)}
            onConfirmar={confirmarEliminar}
          />
        )}
      </div>
    </PageLayout>
  );
}