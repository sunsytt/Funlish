function iniciales(nombre) {
  return nombre.split(" ").slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

export default function PerfilAlumnoHeader({ alumno }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-4 sm:gap-5">
        <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-brand-steel flex items-center justify-center shrink-0">
          <span className="text-white text-lg sm:text-2xl font-extrabold">{iniciales(alumno.nombre)}</span>
        </div>
        <div className="min-w-0">
          <h1 className="text-lg sm:text-2xl font-bold text-brand-midnight truncate">{alumno.nombre}</h1>
          <p className="text-brand-midnight/60 text-xs sm:text-sm">Matrícula: {alumno.matricula}</p>
          <p className="text-brand-midnight/60 text-xs sm:text-sm truncate">{alumno.correo}</p>
        </div>
      </div>
      <span className="self-start sm:self-auto bg-status-success/15 text-status-success font-semibold text-xs sm:text-sm px-4 py-1.5 rounded-full shrink-0">
        {alumno.estado === "activa" ? "Activa" : "Inactiva"}
      </span>
    </div>
  );
}