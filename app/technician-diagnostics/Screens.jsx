"use client";

import { useRef, useState } from "react";

const steps = [
  {
    title: "Test queue",
    file: "test-queue",
    alt: "The queue shows drive and battery warnings while CPU verification runs and memory testing waits",
    text: "The first checks flag drive and battery warnings. The queue shows which tests are still running, so you can see what’s left before drawing a conclusion.",
  },
  {
    title: "Memory failure",
    file: "memory-failure",
    alt: "The RAM pattern test has failed on the Checkerboard pattern and the session has paused",
    text: "The Checkerboard memory pattern fails. The session pauses and records the exact pattern. You can stop here or continue other checks without losing the failure.",
  },
  {
    title: "Workshop view",
    file: "workshop-alert",
    alt: "Full-screen red workshop alert for a simulated memory test failure",
    text: "A full-screen red alert makes the fault visible from the next bench. Return to the test details to see what failed before deciding which module to check first.",
    width: 484,
    height: 331,
  },
];

export function DiagnosticScreen({ file, alt, caption, width = 1024, height = 768 }) {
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
        <img src={src} width={width} height={height} alt={alt} />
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
          <img src={src} loading="lazy" width={width} height={height} alt={alt} />
        </div>
      </dialog>
    </figure>
  );
}

export function WorkshopTour() {
  const [selected, setSelected] = useState(0);
  const step = steps[selected];
  return (
    <div className="diagnostic-tour">
      <div className="diagnostic-switcher">
        <div role="group" aria-label="Sample diagnosis screenshots">
          {steps.map(({ title }, index) => (
            <button
              type="button"
              key={title}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {title} <span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
        <p aria-live="polite">{step.text}</p>
      </div>
      <DiagnosticScreen
        file={step.file}
        alt={step.alt}
        caption={step.title + " · Demo"}
        width={step.width}
        height={step.height}
      />
    </div>
  );
}
