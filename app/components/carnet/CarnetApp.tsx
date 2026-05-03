"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import CarnetDocument from "./CarnetDocument";

export default function CarnetApp() {
  const [imageUrl, setImageUrl] = useState<string>("");
  const [showCutLines, setShowCutLines] = useState(true);
  const [imageFit, setImageFit] = useState<"contain" | "cover">("cover");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Inject 4x6 @page size only while this tool is mounted
  useEffect(() => {
    const style = document.createElement("style");
    style.setAttribute("data-carnet-print", "");
    style.textContent = `@media print { @page { size: 4in 6in; margin: 0; } }`;
    document.head.appendChild(style);
    return () => style.remove();
  }, []);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => setImageUrl(e.target!.result as string);
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <>
      <div className="no-print bg-gray-50 pb-12">
        <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Fotos Carnet</h1>
            <p className="text-sm text-gray-500 mt-1">
              6 fotos (1.1″ × 1.5″) en distribución 3 × 2 — formato vertical
            </p>
          </div>

          {/* Upload zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={[
              "border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors",
              dragging
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50/40",
            ].join(" ")}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
            {imageUrl ? (
              <div className="flex items-center justify-center gap-4 pointer-events-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt="Foto seleccionada"
                  className="w-14 h-20 object-cover rounded shadow"
                />
                <div className="text-left">
                  <p className="font-medium text-gray-700">Foto cargada</p>
                  <p className="text-sm text-gray-400">Hacé clic para cambiarla</p>
                </div>
              </div>
            ) : (
              <div className="space-y-2 pointer-events-none">
                <svg className="w-10 h-10 text-gray-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
                <p className="font-medium text-gray-700">
                  {dragging ? "Soltá la foto aquí" : "Arrastrá o hacé clic para subir tu foto"}
                </p>
                <p className="text-sm text-gray-400">PNG, JPG, WEBP</p>
              </div>
            )}
          </div>

          {imageUrl && (
            <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
              {/* Controls */}
              <div className="space-y-4">
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm space-y-4">
                  <h2 className="font-semibold text-gray-800">Configuración</h2>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Distribución</span>
                      <span className="font-medium text-gray-800">3 col × 2 filas (6 fotos)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Tamaño por foto</span>
                      <span className="font-medium text-gray-800">1.1″ × 1.5″</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Papel</span>
                      <span className="font-medium text-gray-800">4×6 in (10×15 cm)</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-1 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-gray-700">Líneas de corte</span>
                        <p className="text-xs text-gray-400">Guía para separar las fotos</p>
                      </div>
                      <button
                        onClick={() => setShowCutLines((v) => !v)}
                        className={[
                          "relative inline-flex h-6 w-11 items-center rounded-full transition-colors border-2",
                          showCutLines ? "bg-blue-500 border-blue-500" : "bg-gray-200 border-gray-200",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm",
                            showCutLines ? "translate-x-6" : "translate-x-1",
                          ].join(" ")}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-gray-700">Rellenar espacio</span>
                        <p className="text-xs text-gray-400">
                          {imageFit === "cover" ? "Recorta para llenar la celda" : "Muestra la imagen completa"}
                        </p>
                      </div>
                      <button
                        onClick={() => setImageFit((v) => (v === "cover" ? "contain" : "cover"))}
                        className={[
                          "relative inline-flex h-6 w-11 items-center rounded-full transition-colors border-2",
                          imageFit === "cover" ? "bg-blue-500 border-blue-500" : "bg-gray-200 border-gray-200",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm",
                            imageFit === "cover" ? "translate-x-6" : "translate-x-1",
                          ].join(" ")}
                        />
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => window.print()}
                  className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Imprimir
                </button>

                <p className="text-xs text-gray-400 text-center">
                  Seleccioná papel fotográfico 4×6 en el diálogo de impresión
                </p>
              </div>

              {/* Preview */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-700">Vista previa</p>
                <div
                  className="shadow-md rounded overflow-hidden"
                  style={{ aspectRatio: "4 / 6", maxWidth: "240px" }}
                >
                  <CarnetDocument imageUrl={imageUrl} showCutLines={showCutLines} imageFit={imageFit} />
                </div>
              </div>
            </div>
          )}

          {!imageUrl && (
            <p className="text-center text-sm text-gray-400 py-2">
              Las imágenes permanecen en tu dispositivo — no se suben a ningún servidor
            </p>
          )}
        </div>
      </div>

      {/* Print-only document */}
      <div className="print-only hidden">
        <CarnetDocument imageUrl={imageUrl} showCutLines={showCutLines} imageFit={imageFit} />
      </div>
    </>
  );
}
