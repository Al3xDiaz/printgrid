"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import ImageUploader from "./ImageUploader";
import PrintControls from "./PrintControls";
import PrintDocument from "./PrintDocument";
import { generateGridPDF } from "./generatePDF";
import {
  PAGE_DIMENSIONS,
  PrintSettings,
  UploadedImage,
  computeFixedLayout,
} from "./types";

const DEFAULT_SETTINGS: PrintSettings = {
  pageSize: "letter",
  imageFit: "contain",
  showBorder: true,
  layoutMode: "grid",
  imagesPerPage: 4,
  imageWidthIn: 4,
  imageHeightIn: 6,
};

export default function GridApp() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [settings, setSettings] = useState<PrintSettings>(DEFAULT_SETTINGS);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [generatingPDF, setGeneratingPDF] = useState(false);

  // Inject @page size based on selected paper
  useEffect(() => {
    const page = PAGE_DIMENSIONS[settings.pageSize];
    const style = document.createElement("style");
    style.setAttribute("data-grid-print", "");
    style.textContent = `@media print { @page { size: ${page.widthMM}mm ${page.heightMM}mm; margin: 0; } }`;
    document.head.appendChild(style);
    return () => style.remove();
  }, [settings.pageSize]);

  // Clamp imagesPerPage to image count when images change
  useEffect(() => {
    if (images.length === 0) return;
    if (settings.imagesPerPage > images.length) {
      setSettings((prev) => ({ ...prev, imagesPerPage: images.length }));
    }
  }, [images.length, settings.imagesPerPage]);

  const handleAdd = useCallback((newImages: UploadedImage[]) => {
    setImages((prev) => [...prev, ...newImages]);
  }, []);

  const handleRemove = useCallback((id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }, []);

  const handleClear = useCallback(() => setImages([]), []);

  const handleReorder = useCallback((reordered: UploadedImage[]) => {
    setImages(reordered);
  }, []);

  const page = PAGE_DIMENSIONS[settings.pageSize];

  const totalPages = useMemo(() => {
    if (images.length === 0) return 0;
    if (settings.layoutMode === "fixed") {
      const layout = computeFixedLayout(settings.imageWidthIn, settings.imageHeightIn, page);
      return Math.ceil(images.length / Math.max(1, layout.perPage));
    }
    return Math.ceil(images.length / settings.imagesPerPage);
  }, [images.length, settings, page]);

  const handlePrint = () => window.print();

  const handleDownloadPDF = async () => {
    if (generatingPDF) return;
    setGeneratingPDF(true);
    try {
      await generateGridPDF(images, settings);
    } finally {
      setGeneratingPDF(false);
    }
  };

  const layoutSummary =
    settings.layoutMode === "fixed"
      ? `${settings.imageWidthIn}″ × ${settings.imageHeightIn}″ por imagen`
      : `${settings.imagesPerPage} por hoja`;

  return (
    <>
      <div className="no-print bg-gray-50 pb-12">
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Grid de Imágenes</h1>
              <p className="text-sm text-gray-500 mt-0.5">Imprimí varias imágenes por hoja</p>
            </div>
            {images.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownloadPDF}
                  disabled={generatingPDF}
                  className="flex items-center gap-2 bg-white border border-gray-200 hover:border-blue-400 hover:text-blue-600 text-gray-700 font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  {generatingPDF ? "Generando..." : "Descargar PDF"}
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-sm"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Imprimir
                  {totalPages > 0 && (
                    <span className="bg-blue-400 text-white text-xs px-1.5 py-0.5 rounded-full">
                      {totalPages} {totalPages === 1 ? "hoja" : "hojas"}
                    </span>
                  )}
                </button>
              </div>
            )}
          </div>

          <section>
            <ImageUploader
              images={images}
              onAdd={handleAdd}
              onRemove={handleRemove}
              onClear={handleClear}
              onReorder={handleReorder}
            />
          </section>

          {images.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start">
              <div className="space-y-4">
                <PrintControls
                  settings={settings}
                  onChange={setSettings}
                  imageCount={images.length}
                />

                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-700 space-y-1">
                  <p className="font-semibold">Resumen</p>
                  <p>
                    {images.length} {images.length === 1 ? "imagen" : "imágenes"}
                  </p>
                  <p>{layoutSummary}</p>
                  <p>
                    {totalPages} {totalPages === 1 ? "hoja" : "hojas"} de {page.label}
                  </p>
                </div>

                <button
                  onClick={handleDownloadPDF}
                  disabled={generatingPDF}
                  className="w-full flex items-center justify-center gap-2 bg-white border-2 border-gray-200 hover:border-blue-400 hover:text-blue-600 text-gray-700 font-semibold py-3 rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  {generatingPDF ? "Generando PDF..." : "Descargar PDF"}
                </button>

                <button
                  onClick={handlePrint}
                  className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Imprimir {totalPages} {totalPages === 1 ? "hoja" : "hojas"}
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-gray-700">Vista previa</h2>
                  <button
                    onClick={() => setPreviewVisible((v) => !v)}
                    className="text-sm text-blue-500 hover:text-blue-700 transition-colors"
                  >
                    {previewVisible ? "Ocultar" : "Mostrar"}
                  </button>
                </div>

                {previewVisible && totalPages > 0 && (
                  <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                    {Array.from({ length: totalPages }, (_, i) => {
                      const perPage =
                        settings.layoutMode === "fixed"
                          ? Math.max(
                              1,
                              computeFixedLayout(
                                settings.imageWidthIn,
                                settings.imageHeightIn,
                                page
                              ).perPage
                            )
                          : settings.imagesPerPage;
                      const start = i * perPage;
                      const pageImages = images.slice(start, start + perPage);
                      return (
                        <div key={i} className="space-y-1">
                          <p className="text-xs text-gray-400 font-medium">
                            Hoja {i + 1} de {totalPages}
                          </p>
                          <div
                            className="w-full shadow-md rounded overflow-hidden mx-auto"
                            style={{
                              aspectRatio: `${page.widthMM} / ${page.heightMM}`,
                              maxWidth:
                                page.widthMM < 150
                                  ? "260px"
                                  : page.widthMM < 220
                                  ? "100%"
                                  : "100%",
                            }}
                          >
                            <PrintDocument images={pageImages} settings={settings} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {!previewVisible && (
                  <div
                    onClick={() => setPreviewVisible(true)}
                    className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-blue-300 hover:bg-blue-50/30 transition-colors"
                  >
                    <p className="text-gray-400 text-sm">
                      Hacer clic para ver la vista previa de las {totalPages}{" "}
                      {totalPages === 1 ? "hoja" : "hojas"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {images.length === 0 && (
            <div className="text-center py-8 text-gray-400 text-sm space-y-1">
              <p>Cargá imágenes para comenzar</p>
              <p>Las imágenes permanecen en tu dispositivo — no se suben a ningún servidor</p>
            </div>
          )}
        </div>
      </div>

      <div className="print-only hidden">
        <PrintDocument images={images} settings={settings} />
      </div>
    </>
  );
}
