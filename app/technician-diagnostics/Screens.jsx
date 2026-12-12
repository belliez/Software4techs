"use client";

import { useRef } from "react";

export function DiagnosticScreen({ file, alt, caption }) {
  const dialog = useRef(null);
  const src = "/images/diagnostics/" + file + ".png";
  return (
    <figure className="diagnostic-screen">
      <a
        className="diagnostic-enlarge"
        href={src}
        aria-label={"Enlarge screenshot of " + caption}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          if (dialog.current?.showModal) {
            event.preventDefault();
            dialog.current.showModal();
          }
        }}
      >
        <img src={src} width="1280" height="800" alt={alt} />
      </a>
      <figcaption>
        <span>{caption}</span>
        <button type="button" onClick={() => dialog.current.showModal()}>
          Enlarge <span aria-hidden="true">⤢</span>
        </button>
      </figcaption>
      <dialog
        ref={dialog}
        aria-label={caption}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        <div className="diagnostic-viewer">
          <div>
            <a href={src}>Open full size ↗</a>
            <button type="button" onClick={() => dialog.current.close()}>Close ×</button>
          </div>
          <img src={src} loading="lazy" width="1280" height="800" alt={alt} />
        </div>
      </dialog>
    </figure>
  );
}
