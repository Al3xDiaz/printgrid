"use client";

interface Props {
  imageUrl: string;
  showCutLines: boolean;
}

const COLS = 2;
const ROWS = 3;

export default function CarnetDocument({ imageUrl, showCutLines }: Props) {
  return (
    <div
      className="print-page"
      style={{
        width: "100%",
        aspectRatio: "10.16 / 15.24",
        display: "grid",
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridTemplateRows: `repeat(${ROWS}, 1fr)`,
        gap: showCutLines ? "2px" : 0,
        background: showCutLines ? "#9ca3af" : "#fff",
        padding: showCutLines ? "2px" : 0,
        boxSizing: "border-box",
        overflow: "hidden",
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
          }}
        >
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt="Foto carnet"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            <div style={{ width: "100%", height: "100%", background: "#f3f4f6" }} />
          )}
        </div>
      ))}
    </div>
  );
}
