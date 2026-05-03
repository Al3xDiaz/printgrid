"use client";

import { useCallback, useRef, useState } from "react";
import { UploadedImage } from "./types";

interface Props {
  images: UploadedImage[];
  onAdd: (images: UploadedImage[]) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onReorder: (images: UploadedImage[]) => void;
}

export default function ImageUploader({ images, onAdd, onRemove, onClear, onReorder }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const dragSourceId = useRef<string | null>(null);

  const processFiles = useCallback(
    (files: FileList | File[]) => {
      const fileArray = Array.from(files).filter((f) => f.type.startsWith("image/"));
      if (!fileArray.length) return;

      const readers = fileArray.map(
        (file) =>
          new Promise<UploadedImage>((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => {
              resolve({
                id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                url: e.target!.result as string,
                name: file.name,
              });
            };
            reader.readAsDataURL(file);
          })
      );

      Promise.all(readers).then(onAdd);
    },
    [onAdd]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      processFiles(e.dataTransfer.files);
    },
    [processFiles]
  );

  const handleThumbnailDragStart = (id: string) => {
    dragSourceId.current = id;
  };

  const handleThumbnailDrop = (targetId: string) => {
    const sourceId = dragSourceId.current;
    if (!sourceId || sourceId === targetId) return;
    const reordered = [...images];
    const fromIdx = reordered.findIndex((img) => img.id === sourceId);
    const toIdx = reordered.findIndex((img) => img.id === targetId);
    const [moved] = reordered.splice(fromIdx, 1);
    reordered.splice(toIdx, 0, moved);
    onReorder(reordered);
    dragSourceId.current = null;
    setDragOverId(null);
  };

  return (
    <div className={images.length > 0 ? "grid grid-cols-1 lg:grid-cols-2 gap-6 items-start" : ""}>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={[
          "border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors select-none",
          dragging
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50",
        ].join(" ")}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && processFiles(e.target.files)}
        />
        <div className="flex flex-col items-center gap-2 pointer-events-none">
          <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
          <p className="font-medium text-gray-700">
            {dragging ? "Suelta las imágenes aquí" : "Arrastrá imágenes o hacé clic para seleccionar"}
          </p>
          <p className="text-sm text-gray-400">PNG, JPG, WEBP, GIF — sin límite de cantidad</p>
        </div>
      </div>

      {images.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500 font-medium">
              {images.length} {images.length === 1 ? "imagen cargada" : "imágenes cargadas"} — arrastrá para reordenar
            </p>
            <button
              onClick={onClear}
              className="text-sm text-red-500 hover:text-red-700 transition-colors"
            >
              Limpiar todo
            </button>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
            {images.map((img) => (
              <div
                key={img.id}
                draggable
                onDragStart={() => handleThumbnailDragStart(img.id)}
                onDragOver={(e) => { e.preventDefault(); setDragOverId(img.id); }}
                onDragLeave={() => setDragOverId(null)}
                onDrop={() => handleThumbnailDrop(img.id)}
                className={[
                  "relative group aspect-square rounded-lg overflow-hidden cursor-grab active:cursor-grabbing border-2 transition-all",
                  dragOverId === img.id ? "border-blue-500 scale-105" : "border-transparent",
                ].join(" ")}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.url}
                  alt={img.name}
                  className="w-full h-full object-cover pointer-events-none"
                />
                <button
                  onClick={(e) => { e.stopPropagation(); onRemove(img.id); }}
                  className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-auto"
                  aria-label="Eliminar imagen"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
