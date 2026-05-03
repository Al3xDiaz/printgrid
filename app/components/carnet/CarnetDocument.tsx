"use client";

interface Props {
  imageUrl: string;
  showCutLines: boolean;
  imageFit: "contain" | "cover";
}

const COLS = 3;
const ROWS = 2;

// Photo size as % of 4×6 paper: 1.1"/4" = 27.5% wide, 1.5"/6" = 25% tall
const GRID_W = "82.5%";  // 3 × 27.5%
const GRID_H = "50%";    // 2 × 25%

export default function CarnetDocument({ imageUrl, showCutLines, imageFit }: Props) {
  return (
    <div
      className="print-page"
      style={{
        width: "100%",
        aspectRatio: "4 / 6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: GRID_W,
          height: GRID_H,
          display: "grid",
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          gap: showCutLines ? "2px" : 0,
          background: showCutLines ? "#9ca3af" : "transparent",
          padding: showCutLines ? "2px" : 0,
          boxSizing: "border-box",
        }}
      >
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "3px",
            }}
          >
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt="Foto carnet"
                style={{ width: "100%", height: "100%", objectFit: imageFit, display: "block" }}
              />
            ) : (
              <div style={{ width: "100%", height: "100%", background: "#f3f4f6" }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
