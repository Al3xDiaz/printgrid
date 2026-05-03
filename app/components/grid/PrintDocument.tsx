"use client";

import {
  PAGE_DIMENSIONS,
  PrintSettings,
  UploadedImage,
  computeFixedLayout,
  getGridColumns,
} from "./types";

interface Props {
  images: UploadedImage[];
  settings: PrintSettings;
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export default function PrintDocument({ images, settings }: Props) {
  const { imageFit, showBorder, layoutMode } = settings;
  const page = PAGE_DIMENSIONS[settings.pageSize];
  const aspectRatio = `${page.widthMM} / ${page.heightMM}`;

  if (layoutMode === "fixed") {
    const layout = computeFixedLayout(settings.imageWidthIn, settings.imageHeightIn, page);
    const perPage = Math.max(1, layout.perPage);
    const pages = chunkArray(images, perPage);

    const cellWidthPct = (layout.imgWMM / page.widthMM) * 100;
    const cellHeightPct = (layout.imgHMM / page.heightMM) * 100;

    return (
      <div id="print-document">
        {pages.map((pageImages, pageIdx) => (
          <div
            key={pageIdx}
            className="print-page"
            style={{
              width: "100%",
              aspectRatio,
              display: "grid",
              gridTemplateColumns: `repeat(${layout.cols}, ${cellWidthPct}%)`,
              gridTemplateRows: `repeat(${layout.rows}, ${cellHeightPct}%)`,
              justifyContent: "center",
              alignContent: "center",
              gap: 0,
              background: "#fff",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            {Array.from({ length: layout.perPage }, (_, cellIdx) => {
              const img = pageImages[cellIdx];
              return (
                <div
                  key={cellIdx}
                  style={{
                    border: showBorder ? "1px solid #d1d5db" : "none",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: img ? "#fff" : "#f9fafb",
                  }}
                >
                  {img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={img.url}
                      alt={img.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: imageFit,
                        display: "block",
                      }}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    );
  }

  // Auto / grid mode
  const cols = getGridColumns(settings.imagesPerPage);
  const rows = Math.ceil(settings.imagesPerPage / cols);
  const pages = chunkArray(images, settings.imagesPerPage);
  const cellBorder = showBorder ? "1px solid #d1d5db" : "none";

  return (
    <div id="print-document">
      {pages.map((pageImages, pageIdx) => {
        const imageRows: UploadedImage[][] = [];
        for (let r = 0; r < rows; r++) {
          const rowImgs = pageImages.slice(r * cols, (r + 1) * cols);
          if (rowImgs.length > 0) imageRows.push(rowImgs);
        }

        return (
          <div
            key={pageIdx}
            className="print-page"
            style={{
              width: "100%",
              aspectRatio,
              display: "flex",
              flexDirection: "column",
              border: showBorder ? "1px solid #d1d5db" : "none",
              overflow: "hidden",
              boxSizing: "border-box",
              background: "#fff",
            }}
          >
            {imageRows.map((rowImages, rowIdx) => (
              <div
                key={rowIdx}
                style={{
                  flex: 1,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {rowImages.map((img, colIdx) => (
                  <div
                    key={colIdx}
                    style={{
                      width: `${100 / cols}%`,
                      border: cellBorder,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.url}
                      alt={img.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: imageFit,
                        display: "block",
                      }}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
