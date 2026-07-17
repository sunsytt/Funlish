import { X, ExternalLink } from "lucide-react";

const EXTENSIONES_OFICINA = ["doc", "docx", "ppt", "pptx", "xls", "xlsx"];
const EXTENSIONES_IMAGEN = ["png", "jpg", "jpeg", "gif", "webp"];

function obtenerIdYoutube(urlTexto) {
  try {
    const url = new URL(urlTexto);
    if (url.hostname.includes("youtu.be")) return url.pathname.slice(1);
    if (url.hostname.includes("youtube.com")) {
      if (url.pathname === "/watch") return url.searchParams.get("v");
      if (url.pathname.startsWith("/embed/")) return url.pathname.split("/")[2];
    }
  } catch {
    return null;
  }
  return null;
}

// Detecta enlaces de Drive, Docs, Sheets y Slides, y extrae el ID del
// documento sin importar el formato exacto del link que haya copiado el
// docente (.../d/ID/view, .../open?id=ID, etc.)
function obtenerInfoDrive(urlTexto) {
  try {
    const url = new URL(urlTexto);
    const host = url.hostname;

    let tipoGoogle = null;
    if (host.includes("drive.google.com")) tipoGoogle = "drive";
    else if (host.includes("docs.google.com")) {
      if (url.pathname.includes("/document/")) tipoGoogle = "document";
      else if (url.pathname.includes("/spreadsheets/")) tipoGoogle = "spreadsheets";
      else if (url.pathname.includes("/presentation/")) tipoGoogle = "presentation";
    }
    if (!tipoGoogle) return null;

    // ID viene como /d/ID/... o como ?id=ID
    const match = url.pathname.match(/\/d\/([^/]+)/);
    const id = match ? match[1] : url.searchParams.get("id");
    if (!id) return null;

    return { tipoGoogle, id };
  } catch {
    return null;
  }
}

function obtenerExtension(urlTexto) {
  try {
    const { pathname } = new URL(urlTexto);
    const ultimo = pathname.split("/").filter(Boolean).pop() || "";
    return ultimo.split(".").pop()?.toLowerCase() || null;
  } catch {
    return null;
  }
}

function calcularModoPreview(material) {
  const urlTexto = material.url || "";

  const idYoutube = obtenerIdYoutube(urlTexto);
  if (idYoutube) return { modo: "youtube", idYoutube };

  const infoDrive = obtenerInfoDrive(urlTexto);
  if (infoDrive) return { modo: "google", ...infoDrive };

  const extension = obtenerExtension(urlTexto);

  if (material.tipo === "video" || extension === "mp4" || extension === "mov") {
    return { modo: "video" };
  }
  if (material.tipo === "audio" || extension === "mp3" || extension === "wav") {
    return { modo: "audio" };
  }
  if (material.tipo === "imagen" || EXTENSIONES_IMAGEN.includes(extension)) {
    return { modo: "imagen" };
  }
  if (extension === "pdf") {
    return { modo: "pdf" };
  }
  if (EXTENSIONES_OFICINA.includes(extension)) {
    return { modo: "oficina" };
  }
  return { modo: "enlace" };
}

// Arma la URL embebible de Google según el tipo de documento detectado.
function urlEmbedGoogle(infoGoogle) {
  const tipoGoogle = infoGoogle.tipoGoogle;
  const id = infoGoogle.id;
  if (tipoGoogle === "drive") {
    return "https://drive.google.com/file/d/" + id + "/preview";
  }
  return "https://docs.google.com/" + tipoGoogle + "/d/" + id + "/preview";
}

export default function MaterialPreviewModal({ material, onCerrar }) {
  if (!material?.url) {
    // Materiales mock viejos que no tienen URL guardada todavía.
    return (
      <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
        <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl text-center">
          <h2 className="text-base font-black text-[#031B45] mb-2">{material?.nombre}</h2>
          <p className="text-sm text-gray-500 font-medium mb-5">
            Este material no tiene un enlace guardado todavía, así que no se puede previsualizar.
          </p>
          <button
            onClick={onCerrar}
            className="px-6 py-2.5 rounded-full bg-[#4E7CAD] text-sm text-white hover:bg-[#031B45] font-bold transition"
          >
            Cerrar
          </button>
        </div>
      </div>
    );
  }

  const info = calcularModoPreview(material);
  const esYoutube = info.modo === "youtube";
  const esGoogle = info.modo === "google";
  const esVideo = info.modo === "video";
  const esAudio = info.modo === "audio";
  const esImagen = info.modo === "imagen";
  const esPdf = info.modo === "pdf";
  const esOficina = info.modo === "oficina";
  const esEnlace = info.modo === "enlace";

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">

        {/* Encabezado */}
        <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-gray-100 shrink-0">
          <h2 className="text-sm font-black text-[#031B45] truncate">{material.nombre}</h2>
          <div className="flex items-center gap-3 shrink-0">
            <a href={material.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold text-[#4E7CAD] hover:text-[#031B45] transition">
              <ExternalLink size={14} /> Abrir en pestaña nueva
            </a>
            <button onClick={onCerrar} className="text-gray-400 hover:text-[#031B45] transition cursor-pointer">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Contenido según el tipo */}
        <div className="flex-1 overflow-auto bg-gray-50 p-4">

          {esYoutube && (
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
              <iframe
                src={"https://www.youtube.com/embed/" + info.idYoutube}
                title={material.nombre}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}

          {esGoogle && (
            <div className="flex flex-col gap-2">
              <p className="text-[11px] font-semibold text-gray-400 text-center">
                Si no carga, revisa que el archivo esté compartido como "Cualquiera con el enlace puede ver" en Drive.
              </p>
              <iframe
                src={urlEmbedGoogle(info)}
                title={material.nombre}
                allow="autoplay"
                className="w-full aspect-video rounded-xl bg-white border border-gray-200"
              />
            </div>
          )}

          {esVideo && (
            <video controls className="w-full aspect-video rounded-xl bg-black">
              <source src={material.url} />
              Tu navegador no puede reproducir este video.
            </video>
          )}

          {esAudio && (
            <div className="flex items-center justify-center py-10">
              <audio controls className="w-full max-w-md">
                <source src={material.url} />
                Tu navegador no puede reproducir este audio.
              </audio>
            </div>
          )}

          {esImagen && (
            <img
              src={material.url}
              alt={material.nombre}
              className="w-full max-h-[60vh] object-contain rounded-xl mx-auto"
            />
          )}

          {esPdf && (
            <iframe
              src={material.url}
              title={material.nombre}
              className="w-full h-[60vh] rounded-xl bg-white"
            />
          )}

          {esOficina && (
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold text-gray-500 text-center">
                Vista previa de documentos de Office — funciona solo si el enlace es público en internet.
              </p>
              <iframe
                src={"https://docs.google.com/viewer?url=" + encodeURIComponent(material.url) + "&embedded=true"}
                title={material.nombre}
                className="w-full h-[55vh] rounded-xl bg-white border border-gray-200"
              />
            </div>
          )}

          {esEnlace && (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <p className="text-sm font-bold text-gray-400">
                Este tipo de archivo no se puede previsualizar aquí.
              </p>
              <a href={material.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4E7CAD] text-white text-sm font-bold hover:bg-[#031B45] transition">
                <ExternalLink size={16} /> Abrir enlace
              </a>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}