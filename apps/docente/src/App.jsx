import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./pages/Auth/AuthContext";

import LoginPage from "./pages/Login/LoginPage";
import RoleSelectPage from "./pages/Registro/RoleSelectPage";
import RegistroDatosPage from "./pages/Registro/RegistroDatosPage";

import MisGrupos from "./pages/Mis_Grupos/MisGrupos";
import MisClases from "./pages/Mis_Grupos/MisClases";

function RutaProtegida({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter basename="/docente">
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RoleSelectPage />} />
        <Route path="/registro/datos" element={<RegistroDatosPage />} />

        <Route
          path="/profesor"
          element={
            <RutaProtegida>
              <MisGrupos />
            </RutaProtegida>
          }
        />

        <Route
          path="/mis-clases"
          element={
            <RutaProtegida>
              <MisClases />
            </RutaProtegida>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}