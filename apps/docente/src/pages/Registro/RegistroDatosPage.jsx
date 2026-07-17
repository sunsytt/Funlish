import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { useAuth } from "../Auth/AuthContext";
import AuthShell from "../../components/auth/AuthShell";
import CampoTexto from "../../components/auth/CampoTexto";
import StepDots from "../../components/ui/StepDots";
import ilustracionRegistro from "../../assets/images/registroDocente.jpeg";

function matriculaTieneFormatoValido(m, rol) {
  const patron = rol === "docente" ? /^\d{4}$/ : /^\d{6}$/;
  return patron.test(m.trim());
}

function correoTieneFormatoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim());
}

export default function RegistroDatosPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { registrar } = useAuth();

  const rol = location.state?.rol;

  useEffect(() => {
    if (!rol) navigate("/registro", { replace: true });
  }, [rol, navigate]);

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [matricula, setMatricula] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState("");
  const [registroExitoso, setRegistroExitoso] = useState(false);

  function validar() {
    const nuevosErrores = {};

    if (!nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio.";

    if (!correo.trim()) {
      nuevosErrores.correo = "El correo es obligatorio.";
    } else if (!correoTieneFormatoValido(correo)) {
      nuevosErrores.correo = "Ingresa un correo válido.";
    }

    if (!matricula.trim()) {
      nuevosErrores.matricula = "La matrícula es obligatoria.";
    } else if (!matriculaTieneFormatoValido(matricula, rol)) {
      nuevosErrores.matricula = "Matrícula o correo no corresponden al rol seleccionado.";
    }

    if (!contrasena) {
      nuevosErrores.contrasena = "La contraseña es obligatoria.";
    } else if (contrasena.length < 6) {
      nuevosErrores.contrasena = "Debe tener al menos 6 caracteres.";
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  async function manejarSubmit(e) {
    e.preventDefault();
    setErrorGeneral("");
    if (!validar()) return;

    setEnviando(true);
    try {
      await registrar({
        nombre: nombre.trim(),
        correo: correo.trim(),
        matricula: matricula.trim(),
        contrasena,
        rol,
      });
      setRegistroExitoso(true);
    } catch (err) {
      setErrorGeneral(err.message);
    } finally {
      setEnviando(false);
    }
  }

  if (!rol) return null;

  return (
    <AuthShell>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-midnight mb-1">Registro</h1>
          <p className="font-bold text-brand-midnight mb-2 capitalize">{rol}</p>
          <StepDots total={2} current={2} />

          <form onSubmit={manejarSubmit} className="flex flex-col gap-5 mt-6" noValidate>
            <CampoTexto
              id="nombre"
              label="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ingrese su nombre"
              disabled={registroExitoso}
              error={errores.nombre}
            />

            <CampoTexto
              id="correo"
              label="Correo"
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="Ingrese su correo"
              autoComplete="email"
              disabled={registroExitoso}
              error={errores.correo}
            />

            <CampoTexto
              id="matricula"
              label="Matrícula"
              value={matricula}
              onChange={(e) => setMatricula(e.target.value)}
              placeholder="Ingrese su matrícula"
              autoComplete="username"
              disabled={registroExitoso}
              error={errores.matricula}
            />

            <CampoTexto
              id="contrasena"
              label="Contraseña"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              placeholder="Ingrese su contraseña"
              autoComplete="new-password"
              disabled={registroExitoso}
              conToggleContrasena
              mostrarContrasena={mostrarContrasena}
              onToggleMostrarContrasena={() => setMostrarContrasena((v) => !v)}
              error={errores.contrasena}
            />

            {errorGeneral && (
              <div className="flex items-center gap-3 bg-status-error/10 border border-status-error rounded-xl px-4 py-3">
                <AlertTriangle className="text-status-error shrink-0" size={20} />
                <p className="text-sm text-status-error font-medium">{errorGeneral}</p>
              </div>
            )}

            {registroExitoso && (
              <div className="flex items-center gap-3 bg-status-success/10 border border-status-success rounded-xl px-4 py-3">
                <CheckCircle2 className="text-status-success shrink-0" size={20} />
                <p className="text-sm text-status-success font-medium">
                  ¡Registro exitoso! Tu cuenta ha sido creada. Por favor,{" "}
                  <Link to="/login" className="underline font-bold">
                    inicia sesión
                  </Link>
                  .
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={enviando || registroExitoso}
              className="bg-button-DEFAULT hover:bg-button-hover active:bg-button-pressed text-white font-bold rounded-xl py-3
                         transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {enviando ? "Registrando..." : "Registrarme"}
            </button>
          </form>
        </div>

        <img
          src={ilustracionRegistro}
          alt=""
          className="hidden lg:block w-full h-auto rounded-3xl object-cover max-h-130"
        />
      </div>
    </AuthShell>
  );
}