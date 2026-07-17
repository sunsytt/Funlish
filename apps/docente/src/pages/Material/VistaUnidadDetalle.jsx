import { useState } from "react";
import TemaCard from "./TemaCard";
import CrearTemaModal from "./CrearTemaModal";
import EditarTemaModal from "./EditarTemaModal";
import ConfirmarEliminarTemaModal from "./EliminarMaterial";
import EditarMaterialModal from "./EditarMaterialModal";
import ConfirmarEliminarMaterialModal from "./ConfirmarEliminarMaterialModal";
import VistaTemaDetalle from "./VistaTemaDetalle";
import AgregarMaterialModal from "./AgregarMaterialModal";
import { Search, Plus } from "lucide-react";

export default function VistaUnidadDetalle({ unidad, temaActivo, onSeleccionarTema, onVolver }) {
  const [temas, setTemas] = useState(unidad.temas || []);
  const [busqueda, setBusqueda] = useState("");

  const [mostrarCrearTema, setMostrarCrearTema] = useState(false);
  const [temaEnEdicion, setTemaEnEdicion] = useState(null);
  const [temaAEliminar, setTemaAEliminar] = useState(null);
  const [temaParaAgregarMaterial, setTemaParaAgregarMaterial] = useState(null);

  // { tema, material } — el tema se guarda junto porque un material vive
  // dentro de un tema, y necesitamos saber a cuál actualizar/quitarle el item.
  const [materialEnEdicion, setMaterialEnEdicion] = useState(null);
  const [materialAEliminar, setMaterialAEliminar] = useState(null);

  const temasFiltrados = temas.filter((t) =>
    t.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  function agregarNuevoTema(nuevoTema) {
    setTemas((actuales) => [...actuales, nuevoTema]);
    setMostrarCrearTema(false);
  }

  function guardarCambiosTema(temaActualizado) {
    setTemas((actuales) => actuales.map((t) => (t.id === temaActualizado.id ? temaActualizado : t)));
    if (temaActivo?.id === temaActualizado.id) onSeleccionarTema?.(temaActualizado);
    setTemaEnEdicion(null);
  }

  function eliminarTemaConfirmado() {
    setTemas((actuales) => actuales.filter((t) => t.id !== temaAEliminar.id));
    if (temaActivo?.id === temaAEliminar.id) onSeleccionarTema?.(null);
    setTemaAEliminar(null);
  }

  function agregarMaterialAlTema(tema, nuevoMaterial) {
    setTemas((actuales) =>
      actuales.map((t) =>
        t.id === tema.id ? { ...t, materiales: [...(t.materiales || []), nuevoMaterial] } : t
      )
    );
    if (temaActivo?.id === tema.id) {
      onSeleccionarTema?.({ ...temaActivo, materiales: [...(temaActivo.materiales || []), nuevoMaterial] });
    }
    setTemaParaAgregarMaterial(null);
  }

  function editarMaterialDelTema(tema, materialEditado) {
    setTemas((actuales) =>
      actuales.map((t) =>
        t.id === tema.id
          ? { ...t, materiales: (t.materiales || []).map((m) => (m.id === materialEditado.id ? materialEditado : m)) }
          : t
      )
    );
    if (temaActivo?.id === tema.id) {
      onSeleccionarTema?.({
        ...temaActivo,
        materiales: (temaActivo.materiales || []).map((m) => (m.id === materialEditado.id ? materialEditado : m)),
      });
    }
    setMaterialEnEdicion(null);
  }

  function eliminarMaterialDelTema(tema, materialId) {
    setTemas((actuales) =>
      actuales.map((t) =>
        t.id === tema.id ? { ...t, materiales: (t.materiales || []).filter((m) => m.id !== materialId) } : t
      )
    );
    if (temaActivo?.id === tema.id) {
      onSeleccionarTema?.({
        ...temaActivo,
        materiales: (temaActivo.materiales || []).filter((m) => m.id !== materialId),
      });
    }
    setMaterialAEliminar(null);
  }

  // PANTALLA COMPLETA: detalle de un tema (instrucciones + archivos + agregar material)
  if (temaActivo) {
    return (
      <>
        <VistaTemaDetalle
          tema={temaActivo}
          onAgregarMaterial={(t) => setTemaParaAgregarMaterial(t)}
          onEditarMaterial={(material) => setMaterialEnEdicion({ tema: temaActivo, material })}
          onEliminarMaterial={(material) => setMaterialAEliminar({ tema: temaActivo, material })}
        />

        {temaParaAgregarMaterial && (
          <AgregarMaterialModal
            tema={temaParaAgregarMaterial}
            onCerrar={() => setTemaParaAgregarMaterial(null)}
            onAgregado={agregarMaterialAlTema}
          />
        )}

        {materialEnEdicion && (
          <EditarMaterialModal
            material={materialEnEdicion.material}
            onCerrar={() => setMaterialEnEdicion(null)}
            onEditado={(materialEditado) => editarMaterialDelTema(materialEnEdicion.tema, materialEditado)}
          />
        )}

        {materialAEliminar && (
          <ConfirmarEliminarMaterialModal
            material={materialAEliminar.material}
            onCancelar={() => setMaterialAEliminar(null)}
            onConfirmar={() => eliminarMaterialDelTema(materialAEliminar.tema, materialAEliminar.material.id)}
          />
        )}
      </>
    );
  }

  // LISTADO DE TEMAS DE LA UNIDAD
  return (
    <div className="animate-fadeIn w-full bg-[#F7F5F0] min-h-screen p-4 md:p-6 rounded-[32px]">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-[#031B45] tracking-tight">
            Unidad {unidad.numeroUnidad}
          </h2>
          <p className="text-xs font-bold text-gray-400">
            {temas.length} tema{temas.length === 1 ? "" : "s"}
          </p>
        </div>

        <button
          onClick={() => setMostrarCrearTema(true)}
          className="flex items-center gap-1.5 bg-[#4E7CAD] hover:bg-[#031B45] text-white text-xs font-black px-4 py-2.5 rounded-xl transition cursor-pointer shadow-sm"
        >
          <Plus size={14} /> Crear tema
        </button>
      </div>

      <div className="relative w-full mb-6">
        <input
          type="text"
          placeholder="Buscar temas"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="w-full bg-white rounded-full pl-12 pr-4 py-3 text-sm text-[#031B45] font-semibold border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-200 shadow-2xs"
        />
        <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-base font-black text-[#031B45] mb-1">Temas de la unidad</h3>
        {temasFiltrados.length > 0 ? (
          temasFiltrados.map((tema, index) => (
            <TemaCard
              key={tema.id}
              tema={tema}
              index={index}
              onEditar={(t) => setTemaEnEdicion(t)}
              onEliminar={(t) => setTemaAEliminar(t)}
              onVerMaterial={(t) => onSeleccionarTema?.(t)}
              onEditarMaterial={(t, material) => setMaterialEnEdicion({ tema: t, material })}
              onEliminarMaterial={(t, material) => setMaterialAEliminar({ tema: t, material })}
            />
          ))
        ) : (
          <p className="text-xs font-bold text-gray-400 bg-white p-6 rounded-2xl border border-dashed border-gray-200 text-center">
            No se encontraron temas para esta búsqueda.
          </p>
        )}
      </div>

      {mostrarCrearTema && (
        <CrearTemaModal onCerrar={() => setMostrarCrearTema(false)} onCreado={agregarNuevoTema} />
      )}

      {temaEnEdicion && (
        <EditarTemaModal
          tema={temaEnEdicion}
          onCerrar={() => setTemaEnEdicion(null)}
          onEditado={guardarCambiosTema}
        />
      )}

      {temaAEliminar && (
        <ConfirmarEliminarTemaModal
          tema={temaAEliminar}
          onCancelar={() => setTemaAEliminar(null)}
          onConfirmar={eliminarTemaConfirmado}
        />
      )}

      {materialEnEdicion && (
        <EditarMaterialModal
          material={materialEnEdicion.material}
          onCerrar={() => setMaterialEnEdicion(null)}
          onEditado={(materialEditado) => editarMaterialDelTema(materialEnEdicion.tema, materialEditado)}
        />
      )}

      {materialAEliminar && (
        <ConfirmarEliminarMaterialModal
          material={materialAEliminar.material}
          onCancelar={() => setMaterialAEliminar(null)}
          onConfirmar={() => eliminarMaterialDelTema(materialAEliminar.tema, materialAEliminar.material.id)}
        />
      )}
    </div>
  );
}