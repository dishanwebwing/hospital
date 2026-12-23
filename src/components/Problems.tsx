"use client";

import { useState, type ReactNode } from "react";
import { problems } from "@/config/content";
import { Accordion } from "./Accordion";
import { Art } from "./Art";

export function Problems({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(0);
  // Keep the last picture on show when every item is closed.
  const [shown, setShown] = useState(0);

  return (
    <div className="problems-grid">
      <div className="problems-side">
        {children}
        <div className="problems-art" aria-hidden="true">
          {problems.map((p, i) => (
            <div key={p.art} className={`problems-pic ${i === shown ? "is-shown" : ""}`}>
              <Art name={p.art} alt="" sizes="(max-width: 60em) 7rem, 10rem" />
            </div>
          ))}
        </div>
      </div>
      <Accordion
        open={open}
        onChange={(i) => { setOpen(i); if (i >= 0) setShown(i); }}
        items={problems.map((p) => ({
          title: p.title,
          body: <><p>{p.text}</p><p className="fix">{p.fix}</p></>,
        }))}
      />
    </div>
  );
}
