import jsPDF from "jspdf";
import {
  PAGE_DIMENSIONS,
  PrintSettings,
  UploadedImage,
  computeFixedLayout,
  getGridColumns,
} from "./types";

function detectFormat(dataUrl: string): "JPEG" | "PNG" | "WEBP" {
  const match = dataUrl.match(/^data:image\/(\w+);/i);
  const fmt = (match?.[1] ?? "png").toUpperCase();
  if (fmt === "JPG" || fmt === "JPEG") return "JPEG";
  if (fmt === "WEBP") return "WEBP";
  return "PNG";
}

function loadImageDimensions(url: string): Promise<{ w: number; h: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
    img.onerror = reject;
    img.src = url;
  });
}

function fitContainRect(imgW: number, imgH: number, cellW: number, cellH: number) {
  const imgAspect = imgW / imgH;
  const cellAspect = cellW / cellH;
  if (imgAspect > cellAspect) {
    const w = cellW;
    const h = cellW / imgAspect;
    return { x: 0, y: (cellH - h) / 2, w, h };
  }
  const h = cellH;
  const w = cellH * imgAspect;
  return { x: (cellW - w) / 2, y: 0, w, h };
}

export async function generateGridPDF(
  images: UploadedImage[],
  settings: PrintSettings
): Promise<void> {
  if (!images.length) return;

  const page = PAGE_DIMENSIONS[settings.pageSize];
  const pdf = new jsPDF({
    unit: "mm",
    format: [page.widthMM, page.heightMM],
    orientation: page.widthMM > page.heightMM ? "landscape" : "portrait",
  });

  let cols: number;
  let rows: number;
  let cellW: number;
  let cellH: number;
  let perPage: number;
  let marginX = 0;
  let marginY = 0;

  if (settings.layoutMode === "fixed") {
    const layout = computeFixedLayout(settings.imageWidthIn, settings.imageHeightIn, page);
    cols = layout.cols;
    rows = layout.rows;
    cellW = layout.imgWMM;
    cellH = layout.imgHMM;
    perPage = layout.perPage;
    marginX = (page.widthMM - cols * cellW) / 2;
    marginY = (page.heightMM - rows * cellH) / 2;
  } else {
    cols = getGridColumns(settings.imagesPerPage);
    rows = Math.ceil(settings.imagesPerPage / cols);
    cellW = page.widthMM / cols;
    cellH = page.heightMM / rows;
    perPage = settings.imagesPerPage;
  }

  for (let i = 0; i < images.length; i++) {
    if (i > 0 && i % perPage === 0) pdf.addPage();
    const idxInPage = i % perPage;
    const col = idxInPage % cols;
    const row = Math.floor(idxInPage / cols);
    const cellX = marginX + col * cellW;
    const cellY = marginY + row * cellH;

    const img = images[i];
    const format = detectFormat(img.url);

    let x = cellX;
    let y = cellY;
    let w = cellW;
    let h = cellH;

    if (settings.imageFit === "contain") {
      try {
        const { w: imgW, h: imgH } = await loadImageDimensions(img.url);
        const rect = fitContainRect(imgW, imgH, cellW, cellH);
        x = cellX + rect.x;
        y = cellY + rect.y;
        w = rect.w;
        h = rect.h;
      } catch {
        // fallback: stretch
      }
    }

    pdf.addImage(img.url, format, x, y, w, h);
  }

  pdf.save(`printgrid-${Date.now()}.pdf`);
}
