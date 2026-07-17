import BarraHabilidad from "./BarraHabilidad";

// Colores rotativos para diferenciar cada tema visualmente
const COLORES = ["#F5A623", "#2DD4BF", "#F472B6", "#A78BFA", "#60A5FA"];

export default function TarjetaTemasMenorRendimiento({ temas }) {
  const maximo = Math.max(...temas.map((t) => t.maximo), 1);

  return (
    <div className="bg-white rounded-[24px] p-6 border border-gray-100 shadow-xs">
      <h3 className="text-lg font-black text-[#031B45] mb-5">Temas con menor rendimiento</h3>

      <div className="flex flex-col gap-4">
        {temas.map((tema, i) => (
          <BarraHabilidad
            key={tema.nombre}
            label={tema.nombre}
            valor={tema.promedio}
            maximo={maximo}
            unidad="%"
            color={COLORES[i % COLORES.length]}
          />
        ))}
      </div>
    </div>
  );
}