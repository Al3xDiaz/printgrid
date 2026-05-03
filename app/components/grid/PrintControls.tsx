"use client";

import {
  ImageFit,
  LayoutMode,
  PAGE_DIMENSIONS,
  PageSize,
  PRESET_LAYOUTS,
  PrintSettings,
  computeFixedLayout,
} from "./types";

interface Props {
  settings: PrintSettings;
  onChange: (settings: PrintSettings) => void;
  imageCount: number;
}

const PAGE_ORDER: PageSize[] = ["letter", "oficio", "legal", "a4", "a5", "a3", "4x6", "5x7"];

export default function PrintControls({ settings, onChange, imageCount }: Props) {
  const update = (partial: Partial<PrintSettings>) =>
    onChange({ ...settings, ...partial });

  const maxN = Math.max(1, imageCount);
  const page = PAGE_DIMENSIONS[settings.pageSize];
  const fixedLayout =
    settings.layoutMode === "fixed"
      ? computeFixedLayout(settings.imageWidthIn, settings.imageHeightIn, page)
      : null;

  const customN =
    !PRESET_LAYOUTS.includes(settings.imagesPerPage as typeof PRESET_LAYOUTS[number])
      ? settings.imagesPerPage
      : "";

  const fixedExceeds =
    fixedLayout &&
    (settings.imageWidthIn * 25.4 > page.widthMM ||
      settings.imageHeightIn * 25.4 > page.heightMM);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-5 shadow-sm">
      <h2 className="font-semibold text-gray-800 text-lg">Configuración de impresión</h2>

      {/* Page size dropdown */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Tamaño de hoja</label>
        <select
          value={settings.pageSize}
          onChange={(e) => update({ pageSize: e.target.value as PageSize })}
          className="w-full bg-white border-2 border-gray-200 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-800 focus:border-blue-400 focus:outline-none transition-colors cursor-pointer"
        >
          {PAGE_ORDER.map((size) => (
            <option key={size} value={size}>
              {PAGE_DIMENSIONS[size].label} — {PAGE_DIMENSIONS[size].description}
            </option>
          ))}
        </select>
      </div>

      {/* Layout mode */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Modo de tamaño</label>
        <div className="flex gap-2">
          {([
            { value: "grid", label: "Auto", desc: "Dividir hoja" },
            { value: "fixed", label: "Tamaño fijo", desc: "En pulgadas" },
          ] as { value: LayoutMode; label: string; desc: string }[]).map(
            ({ value, label, desc }) => (
              <button
                key={value}
                onClick={() => update({ layoutMode: value })}
                className={[
                  "flex-1 py-2 px-3 rounded-lg text-sm border-2 transition-all text-left",
                  settings.layoutMode === value
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300",
                ].join(" ")}
              >
                <span className="font-medium text-gray-800 block">{label}</span>
                <span className="text-xs text-gray-400">{desc}</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Auto / grid mode */}
      {settings.layoutMode === "grid" && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Imágenes por hoja
            <span className="text-xs text-gray-400 font-normal ml-1">
              (máx. {maxN})
            </span>
          </label>
          <div className="flex flex-wrap gap-2">
            {PRESET_LAYOUTS.map((n) => {
              const disabled = n > maxN;
              const active = settings.imagesPerPage === n;
              return (
                <button
                  key={n}
                  disabled={disabled}
                  onClick={() => update({ imagesPerPage: n })}
                  className={[
                    "w-10 h-10 rounded-lg text-sm font-semibold border-2 transition-all",
                    active
                      ? "border-blue-500 bg-blue-500 text-white"
                      : "border-gray-200 bg-white text-gray-700 hover:border-blue-300",
                    disabled
                      ? "opacity-40 cursor-not-allowed hover:border-gray-200"
                      : "",
                  ].join(" ")}
                >
                  {n}
                </button>
              );
            })}
            <input
              type="number"
              min={1}
              max={maxN}
              value={customN}
              placeholder="N"
              onChange={(e) => {
                const v = parseInt(e.target.value);
                if (Number.isFinite(v) && v >= 1 && v <= maxN) {
                  update({ imagesPerPage: v });
                }
              }}
              className="w-14 h-10 rounded-lg text-sm text-center border-2 border-gray-200 focus:border-blue-400 focus:outline-none"
            />
          </div>
          <p className="text-xs text-gray-400">
            Se distribuyen en grilla automáticamente
          </p>
        </div>
      )}

      {/* Fixed mode */}
      {settings.layoutMode === "fixed" && (
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Tamaño de cada imagen (pulgadas)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-xs text-gray-400 mb-1">Ancho</p>
              <input
                type="number"
                min={0.5}
                step={0.1}
                value={settings.imageWidthIn}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  if (Number.isFinite(v) && v > 0) update({ imageWidthIn: v });
                }}
                className="w-full h-10 rounded-lg text-sm text-center border-2 border-gray-200 focus:border-blue-400 focus:outline-none"
              />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Alto</p>
              <input
                type="number"
                min={0.5}
                step={0.1}
                value={settings.imageHeightIn}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  if (Number.isFinite(v) && v > 0) update({ imageHeightIn: v });
                }}
                className="w-full h-10 rounded-lg text-sm text-center border-2 border-gray-200 focus:border-blue-400 focus:outline-none"
              />
            </div>
          </div>
          {fixedLayout && !fixedExceeds && (
            <p className="text-xs text-gray-500">
              Caben{" "}
              <span className="font-semibold text-gray-700">{fixedLayout.perPage}</span>{" "}
              {fixedLayout.perPage === 1 ? "imagen" : "imágenes"} por hoja ({fixedLayout.cols}{" "}
              × {fixedLayout.rows})
            </p>
          )}
          {fixedExceeds && (
            <p className="text-xs text-red-500">
              La imagen es más grande que la hoja seleccionada
            </p>
          )}
        </div>
      )}

      {/* Image fit */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Ajuste de imagen</label>
        <div className="flex gap-2">
          {([
            { value: "contain", label: "Contener", desc: "Imagen completa" },
            { value: "cover", label: "Rellenar", desc: "Recorta bordes" },
          ] as { value: ImageFit; label: string; desc: string }[]).map(
            ({ value, label, desc }) => (
              <button
                key={value}
                onClick={() => update({ imageFit: value })}
                className={[
                  "flex-1 py-2 px-3 rounded-lg text-sm border-2 transition-all text-left",
                  settings.imageFit === value
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300",
                ].join(" ")}
              >
                <span className="font-medium text-gray-800 block">{label}</span>
                <span className="text-xs text-gray-400">{desc}</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Border */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-sm font-medium text-gray-700">Mostrar bordes</span>
          <p className="text-xs text-gray-400">Línea divisoria entre imágenes</p>
        </div>
        <button
          onClick={() => update({ showBorder: !settings.showBorder })}
          className={[
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors border-2",
            settings.showBorder
              ? "bg-blue-500 border-blue-500"
              : "bg-gray-200 border-gray-200",
          ].join(" ")}
        >
          <span
            className={[
              "inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm",
              settings.showBorder ? "translate-x-6" : "translate-x-1",
            ].join(" ")}
          />
        </button>
      </div>
    </div>
  );
}
