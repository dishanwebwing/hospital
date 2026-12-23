"use client";

import { useState } from "react";
import { problems } from "@/config/content";
import { Accordion } from "./Accordion";
import { Art } from "./Art";

export function Problems() {
  const [open, setOpen] = useState(0);
  // Keep the last picture on show when every item is closed.
  const [shown, setShown] = useState(0);

  return (
    <div className="problems-grid">
      <Accordion
        open={open}
        onChange={(i) => { setOpen(i); if (i >= 0) setShown(i); }}
        items={problems.map((p) => ({
          title: p.title,
          body: <><p>{p.text}</p><p className="fix">{p.fix}</p></>,
        }))}
      />
      <div className="arch arch-sky problems-art" aria-hidden="true">
        {problems.map((p, i) => (
          <div key={p.art} className={`problems-pic ${i === shown ? "is-shown" : ""}`}>
            <Art name={p.art} alt="" sizes="(max-width: 60em) 50vw, 20rem" float />
          </div>
        ))}
      </div>
    </div>
  );
}
