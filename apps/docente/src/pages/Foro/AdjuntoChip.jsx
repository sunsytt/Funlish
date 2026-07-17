import { useState, useEffect, createElement } from "react";
import { Link2 } from "lucide-react";

const EXTENSIONES_ARCHIVO = /\.(pdf|png|jpe?g|gif|webp|mp4|mov|mp3|wav|docx?|xlsx?|pptx?)$/i;

function esYoutube(url) {
  try {
    const { hostname } = new URL(url);
    return hostname.includes("youtube.com") || hostname.includes("youtu.be");
  } catch {
    return false;
  }
}

function obtenerNombreArchivoDesdeUrl(url) {
  try {
    const { pathname } = new URL(url);
    const segmentos = pathname.split("/").filter(Boolean);
    const ultimo = segmentos[segmentos.length - 1];
    if (!ultimo || !EXTENSIONES_ARCHIVO.test(ultimo)) return null;
    return decodeURIComponent(ultimo);
  } catch {
    return null;
  }
}

export default function AdjuntoChip({ url }) {
  const nombreArchivo = obtenerNombreArchivoDesdeUrl(url);
  const [tituloYoutube, setTituloYoutube] = useState(null);
  const [cargando, setCargando] = useState(esYoutube(url) && !nombreArchivo);

  useEffect(() => {
    if (nombreArchivo || !esYoutube(url)) return;

    let cancelado = false;
    setCargando(true);

    fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((datos) => {
        if (!cancelado && datos?.title) setTituloYoutube(datos.title);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    return () => {
      cancelado = true;
    };
  }, [url, nombreArchivo]);

  let texto = "Ver enlace";

  if (nombreArchivo) {
    texto = nombreArchivo;
  } else if (esYoutube(url)) {
    texto = cargando ? "Cargando video..." : tituloYoutube || "Ver video en YouTube";
  }

  return createElement(
    "a",
    {
      href: url,
      target: "_blank",
      rel: "noopener noreferrer",
      onClick: (e) => e.stopPropagation(),
      className:
        "inline-flex items-center gap-2 bg-[#DCEBFB] text-brand-midnight rounded-xl px-3 py-2 text-xs font-bold hover:opacity-80 transition max-w-full",
    },
    createElement(Link2, { size: 14, className: "shrink-0" }),
    createElement("span", { className: "truncate" }, texto)
  );
}