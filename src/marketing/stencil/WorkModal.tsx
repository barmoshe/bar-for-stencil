"use client";

import { useEffect, useRef } from "react";
import { WORKS } from "./works";

// The project window (ADR 1159, pattern from bar-for-mccann): a native <dialog>;
// Esc and a backdrop click close it; previous and next move through the work.
export function WorkModal({
  index,
  onClose,
  onGo,
}: {
  index: number | null;
  onClose: () => void;
  onGo: (i: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
    if (index !== null) bodyRef.current?.scrollTo({ top: 0 });
  }, [index]);

  const w = index !== null ? WORKS[index] : null;
  const n = WORKS.length;

  return (
    <dialog
      ref={ref}
      className="st-modal"
      aria-labelledby="st-modal-h"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {w && index !== null && (
        <div className="st-modal-body" ref={bodyRef}>
          <header className="st-modal-head">
            <span className="st-modal-idx">
              {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {w.tag}
            </span>
            <button type="button" className="st-modal-x" onClick={onClose} aria-label="Close">
              <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </header>
          <h2 id="st-modal-h" className="st-modal-title">
            {w.name}
          </h2>
          <p className="st-modal-line">{w.line}</p>

          <div className="st-modal-shots">
            {w.shots.map((s) => (
              <figure key={s.src}>
                {s.video ? (
                  <video src={s.video} poster={s.src} width={s.w} height={s.h} muted loop playsInline autoPlay aria-label={s.alt} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.src} width={s.w} height={s.h} alt={s.alt} loading="lazy" />
                )}
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div className="st-modal-text">
            {w.about.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
            <dl className="st-modal-meta">
              <div>
                <dt>My part</dt>
                <dd>{w.role}</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>{w.stack.join(" · ")}</dd>
              </div>
            </dl>
            {w.links.length > 0 && (
              <p className="st-modal-links">
                {w.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </p>
            )}
          </div>

          <nav className="st-modal-nav" aria-label="Other projects">
            <button type="button" onClick={() => onGo((index + n - 1) % n)}>
              ← {WORKS[(index + n - 1) % n].name}
            </button>
            <button type="button" onClick={() => onGo((index + 1) % n)}>
              {WORKS[(index + 1) % n].name} →
            </button>
          </nav>
        </div>
      )}
    </dialog>
  );
}
