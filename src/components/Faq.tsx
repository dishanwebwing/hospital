"use client";

import { useState } from "react";
import { faqs } from "@/config/content";
import { Accordion } from "./Accordion";

export function Faq() {
  const [open, setOpen] = useState(0);
  return <Accordion open={open} onChange={setOpen} items={faqs.map(({ q, a }) => ({ title: q, body: <p>{a}</p> }))} />;
}
