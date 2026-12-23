"use client";

import { useId, type ReactNode } from "react";

type Props = {
  items: { title: string; body: ReactNode }[];
  /** Index of the open item, or -1 when all are closed. */
  open: number;
  onChange: (index: number) => void;
};

export function Accordion({ items, open, onChange }: Props) {
  const id = useId();
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title} className={`accordion-item ${isOpen ? "is-open" : ""}`}>
            <h3>
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                onClick={() => onChange(isOpen ? -1 : i)}
              >
                {item.title}
                <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 3v14M3 10h14" /></svg>
              </button>
            </h3>
            <div id={`${id}-p${i}`} className="accordion-panel" role="region" aria-labelledby={`${id}-b${i}`} inert={!isOpen}>
              <div>{item.body}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
