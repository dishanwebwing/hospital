"use client";

import { useEffect, useState } from "react";
import { groups, modules, type Group } from "@/config/content";
import { Art } from "./Art";

const filters = [{ id: "all", label: "All" }, ...groups] as const;
type Filter = "all" | Group;

export function Modules() {
  const [show, setShow] = useState<Filter>("all");

  // Footer links such as #modules-care open that group, from anywhere on the page.
  useEffect(() => {
    const open = (hash: string) => {
      const found = filters.find((f) => hash === `#modules-${f.id}`);
      if (found) setShow(found.id);
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href*='#modules-']");
      if (link) open((link as HTMLAnchorElement).hash);
    };
    open(window.location.hash);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <div className="tabs" role="group" aria-label="Show modules">
        {filters.map((f) => (
          <button key={f.id} type="button" id={`modules-${f.id}`} aria-pressed={f.id === show} aria-controls="module-list" onClick={() => setShow(f.id)}>
            {f.label}
          </button>
        ))}
      </div>
      <ul className={`modules is-${show}`} id="module-list">
        {modules.map((m) => (
          <li key={m.title} className={`module tone-${m.tone}`} hidden={show !== "all" && show !== m.group}>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
            <Art name={m.art} alt="" sizes="9.375rem" className={m.tone === 0 ? "lit" : ""} />
          </li>
        ))}
      </ul>
    </>
  );
}
