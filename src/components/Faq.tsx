"use client";

import { useState } from "react";
import { faqs } from "@/config/content";
import { Accordion } from "./Accordion";

export function Faq() {
  const [open, setOpen] = useState(0);
  const items = faqs.map(({ q, a, confirm }) => ({
    title: q,
    body: <p>{a}{confirm && <> <span className="placeholder">[To be confirmed]</span></>}</p>,
  }));
  const half = Math.ceil(items.length / 2);
  // Two real columns, so opening a question never moves one to the other column.
  return (
    <div className="faq-grid">
      <Accordion items={items.slice(0, half)} open={open} onChange={setOpen} />
      <Accordion items={items.slice(half)} open={open - half} onChange={(i) => setOpen(i < 0 ? -1 : i + half)} />
    </div>
  );
}
