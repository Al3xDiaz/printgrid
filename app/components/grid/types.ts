export type PageSize = "letter" | "oficio" | "legal" | "a4" | "a5" | "a3" | "4x6" | "5x7";
export type ImageFit = "contain" | "cover";
export type LayoutMode = "grid" | "fixed";

export interface UploadedImage {
  id: string;
  url: string;
  name: string;
}

export interface PrintSettings {
  pageSize: PageSize;
  imageFit: ImageFit;
  showBorder: boolean;
  layoutMode: LayoutMode;
  imagesPerPage: number;        // grid mode
  imageWidthIn: number;          // fixed mode (inches)
  imageHeightIn: number;         // fixed mode (inches)
}

export const PRESET_LAYOUTS = [1, 2, 4, 6, 8, 9] as const;

export interface PageDim {
  widthMM: number;
  heightMM: number;
  label: string;
  description: string;
}

export const PAGE_DIMENSIONS: Record<PageSize, PageDim> = {
  letter: { widthMM: 215.9, heightMM: 279.4, label: "Carta",  description: "8.5 × 11 in" },
  oficio: { widthMM: 215.9, heightMM: 330.2, label: "Oficio", description: "8.5 × 13 in" },
  legal:  { widthMM: 215.9, heightMM: 355.6, label: "Legal",  description: "8.5 × 14 in" },
  a4:     { widthMM: 210,   heightMM: 297,   label: "A4",     description: "210 × 297 mm" },
  a5:     { widthMM: 148,   heightMM: 210,   label: "A5",     description: "148 × 210 mm" },
  a3:     { widthMM: 297,   heightMM: 420,   label: "A3",     description: "297 × 420 mm" },
  "4x6":  { widthMM: 101.6, heightMM: 152.4, label: "4×6",    description: "Foto 4 × 6 in" },
  "5x7":  { widthMM: 127,   heightMM: 177.8, label: "5×7",    description: "Foto 5 × 7 in" },
};

export function getGridColumns(n: number): number {
  if (n === 1) return 1;
  if (n === 2) return 1;
  if (n <= 4) return 2;
  if (n <= 6) return 2;
  if (n <= 9) return 3;
  return Math.ceil(Math.sqrt(n));
}

export function computeFixedLayout(
  imageWidthIn: number,
  imageHeightIn: number,
  page: PageDim
): { cols: number; rows: number; perPage: number; imgWMM: number; imgHMM: number } {
  const imgWMM = imageWidthIn * 25.4;
  const imgHMM = imageHeightIn * 25.4;
  const cols = Math.max(1, Math.floor(page.widthMM / imgWMM));
  const rows = Math.max(1, Math.floor(page.heightMM / imgHMM));
  return { cols, rows, perPage: cols * rows, imgWMM, imgHMM };
}
