import { Eye, EyeOff } from "lucide-react";

export default function CampoTexto({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  autoComplete,
  disabled = false,
  conToggleContrasena = false,
  mostrarContrasena,
  onToggleMostrarContrasena,
}) {
  const tipoReal = conToggleContrasena ? (mostrarContrasena ? "text" : "password") : type;

  return (
    <div>
      <label htmlFor={id} className="block font-bold text-brand-midnight mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={tipoReal}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          className={`w-full px-4 py-3 ${conToggleContrasena ? "pr-12" : ""} rounded-xl border-2 bg-white text-brand-midnight outline-none transition-colors
                      focus:ring-2 focus:ring-status-info disabled:opacity-60
                      ${error ? "border-status-error" : "border-transparent"}`}
        />
        {conToggleContrasena && (
          <button
            type="button"
            onClick={onToggleMostrarContrasena}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-midnight/60 hover:text-brand-midnight transition-colors"
            aria-label={mostrarContrasena ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {mostrarContrasena ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {error && <p className="text-status-error text-sm font-medium mt-1">{error}</p>}
    </div>
  );
}