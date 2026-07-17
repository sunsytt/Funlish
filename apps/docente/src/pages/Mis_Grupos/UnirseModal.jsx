import { useState } from "react";
import { estudianteApi } from "../../services/estudianteApi";

export default function UnirseModal({ estudianteId, onCerrar, onUnido }) {
  const [codigo, setCodigo] = useState("");
  const [error, setError] = useState("");

  async function manejarSubmit(e) {
    e.preventDefault();

    if (codigo.trim().length !== 8) {
      setError("El código de acceso debe tener exactamente 8 caracteres");
      return;
    }

    /*try {
      await estudianteApi.unirseAGrupo(estudianteId, codigo.toUpperCase());
      onUnido();
    } catch (err) {
      setError("Código inválido o ya estás inscrito");
    }*/
   onUnido();
  }

  return (
    <div id="modal-unirse-clase">
      <form onSubmit={manejarSubmit}>
        <h2>Unirse a clase</h2>
        <input 
          placeholder="Ingresa el código" 
          value={codigo} 
          maxLength={8} 
          onChange={(e) => setCodigo(e.target.value)} 
        />
        {error && <p style={{color: 'red'}}>{error}</p>}
        <button type="button" onClick={onCerrar}>Cancelar</button>
        <button type="submit">Unirse</button>
      </form>
    </div>
  );
}