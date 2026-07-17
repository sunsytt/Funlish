import { useEffect, useState } from "react";
import { estudianteApi } from "../../services/estudianteApi";
import UnirseModal from "./UnirseModal";

const ESTUDIANTE_ID = 2; 

export default function MisClases() {
  const [grupos, setGrupos] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);

  useEffect(() => { cargarMisGrupos(); }, []);

  async function cargarMisGrupos() {
    try {
      //const datos = await estudianteApi.listarMisGrupos(ESTUDIANTE_ID);
      const datos = [
            { id: 1, nombre: "Inglés 6C", cuatrimestre: 6 },
            { id: 2, nombre: "Inglés 3A", cuatrimestre: 3 }
        ];
      setGrupos(datos);
    } catch (error) {
      console.error("Error al cargar clases del alumno", error);
    }
  }
  
  if (grupos.length === 0) {
        return (
            <div>
            <h1>¡Hola! Listo para seguir practicando hoy?</h1>
            <button onClick={() => setMostrarModal(true)}>+ Unirse a un grupo</button>
            {mostrarModal && <UnirseModal estudianteId={ESTUDIANTE_ID} onCerrar={() => setMostrarModal(false)} onUnido={() => { setMostrarModal(false); cargarMisGrupos(); }} />}
            </div>
        );
    }

  return (
    <div>
      <h1>Mis clases (Alumno)</h1>
      <ul>
        {grupos.map(g => (
          <li key={g.id}>
            <strong>{g.nombre}</strong> - Cuatrimestre: {g.cuatrimestre}
          </li>
        ))}
      </ul>
      <button onClick={() => setMostrarModal(true)}>+ Unirse a clase</button>
      
      {mostrarModal && (
        <UnirseModal 
          estudianteId={ESTUDIANTE_ID}
          onCerrar={() => setMostrarModal(false)}
          onUnido={() => { setMostrarModal(false); cargarMisGrupos(); }}
        />
      )}
    </div>
  );
}