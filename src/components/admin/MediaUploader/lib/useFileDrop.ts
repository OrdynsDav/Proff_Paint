"use client";

import { useEffect, useEffectEvent, useState } from "react";

// перетаскивание файлов в любое место окна
export function useFileDrop(onFiles: (files: File[]) => void) {
  const [dragging, setDragging] = useState(false);
  const handleFiles = useEffectEvent(onFiles);

  useEffect(() => {
    // картинку с самой страницы тоже можно потащить, такой перенос пропускаем
    let internal = false;
    const controller = new AbortController();
    const { signal } = controller;

    const hasFiles = (event: DragEvent) =>
      !internal && Boolean(event.dataTransfer?.types.includes("Files"));

    window.addEventListener("dragstart", () => (internal = true), { signal });
    window.addEventListener("dragend", () => (internal = false), { signal });

    window.addEventListener(
      "dragover",
      (event) => {
        if (!hasFiles(event)) return;
        event.preventDefault(); // без этого браузер не даст бросить файл
        setDragging(true);
      },
      { signal },
    );

    window.addEventListener(
      "dragleave",
      (event) => {
        // relatedTarget пуст, когда курсор ушёл за пределы окна
        if (!event.relatedTarget) setDragging(false);
      },
      { signal },
    );

    window.addEventListener(
      "drop",
      (event) => {
        if (!hasFiles(event)) return;
        event.preventDefault(); // иначе браузер откроет файл вместо загрузки
        setDragging(false);

        const files = Array.from(event.dataTransfer?.files ?? []);
        if (files.length > 0) handleFiles(files);
      },
      { signal },
    );

    return () => controller.abort();
  }, []);

  return dragging;
}
