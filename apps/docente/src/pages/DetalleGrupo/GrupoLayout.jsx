import { useEffect, useState } from "react";
import { MessageCircle, BookOpen, ClipboardList, User } from "lucide-react";
import PageLayout from "../../components/layout/PageLayout";
import SidebarGrupo from "../../components/layout/SidebarGrupo";
import ModuleBanner from "../../components/common/ModuleBanner";
import Foro from "../Foro/Foro";
import Material from "../Material/Material";
import Actividades from "../Actividades/Actividades";
import Perfil from "../Perfil/Perfil";

const MODULOS = {
  foro: {
    titulo: "Foro",
    descripcion: "Comparte tus ideas y conocimientos con tus alumnos",
    icono: MessageCircle,
  },
  material: {
    titulo: "Material",
    descripcion: "Organiza los temas y sube materiales para cada unidad.",
    icono: BookOpen,
  },
  actividades: {
    titulo: "Actividades",
    descripcion: "Configura tareas y actividades dinámicas para tus alumnos.",
    icono: ClipboardList,
  },
  perfil: {
    titulo: "Perfil",
    descripcion: "Consulta el rendimiento del grupo y de cada alumno.",
    icono: User,
  },
};

export default function GrupoLayout({ grupoActivo, onVolver }) {
  const [subModulo, setSubModulo] = useState("material");

  const [unidadActiva, setUnidadActiva] = useState(null);
  const [temaMaterialActivo, setTemaMaterialActivo] = useState(null);

  const [temaActividadActivo, setTemaActividadActivo] = useState(null);

  useEffect(() => {
    setSubModulo("material");
    setUnidadActiva(null);
    setTemaMaterialActivo(null);
    setTemaActividadActivo(null);
  }, [grupoActivo?.id]);

  function cambiarModulo(id) {
    setSubModulo(id);
    setUnidadActiva(null);
    setTemaMaterialActivo(null);
    setTemaActividadActivo(null);
  }

  const nombreGrupoFormateado = grupoActivo?.nombre?.trim() || "Grupo sin nombre";
  const moduloInfo = MODULOS[subModulo] ?? MODULOS.material;

  const mostrarBanner =
    !(subModulo === "material" && unidadActiva) &&
    !(subModulo === "actividades" && temaActividadActivo);

  const breadcrumbs = [
    { label: "Mis grupos", onClick: () => onVolver?.() },
    { label: nombreGrupoFormateado },
    {
      label: moduloInfo.titulo,
      onClick:
        unidadActiva || temaMaterialActivo
          ? () => {
              setUnidadActiva(null);
              setTemaMaterialActivo(null);
            }
          : undefined,
    },
    ...(unidadActiva
      ? [
          {
            label: `Unidad ${unidadActiva.numeroUnidad}`,
            onClick: temaMaterialActivo ? () => setTemaMaterialActivo(null) : undefined,
          },
        ]
      : []),
    ...(temaMaterialActivo ? [{ label: temaMaterialActivo.nombre }] : []),
  ];

  return (
    <PageLayout
      breadcrumbs={breadcrumbs}
      sidebar={
        <SidebarGrupo
          moduloActivo={subModulo}
          onCambiarModulo={cambiarModulo}
          onVolver={onVolver}
        />
      }
    >
      <div className="p-4 md:p-6 lg:p-8 flex flex-col h-full w-full box-border">

        {mostrarBanner && (
          <ModuleBanner
            title={moduloInfo.titulo}
            subtitle={moduloInfo.descripcion}
            icon={moduloInfo.icono}
          />
        )}

        <div className="flex-1 w-full">
          {subModulo === "foro" && <Foro grupoActivo={grupoActivo} />}

          {subModulo === "material" && (
            <Material
              grupoId={grupoActivo?.id}
              unidadActiva={unidadActiva}
              onSeleccionarUnidad={setUnidadActiva}
              temaActivo={temaMaterialActivo}
              onSeleccionarTema={setTemaMaterialActivo}
            />
          )}

          {subModulo === "actividades" && (
            <Actividades grupoId={grupoActivo?.id} onTemaActivo={setTemaActividadActivo} />
          )}

          {subModulo === "perfil" && <Perfil grupoId={grupoActivo?.id} />}
        </div>
      </div>
    </PageLayout>
  );
}