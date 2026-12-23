"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { BedsScreen, DashboardScreen, DoctorScreen, PatientScreens } from "./Screens";

const tabs = [
  { id: "dashboard", label: "Hospital dashboard", title: "The whole hospital on one screen.", text: "Patients, beds, collections and the status of every department.", screen: <DashboardScreen /> },
  { id: "doctor", label: "Doctor and staff", title: "Everything about the patient, side by side.", text: "Patient history, prescription and admitted patients.", screen: <DoctorScreen /> },
  { id: "beds", label: "Beds and billing", title: "See every bed and every bill.", text: "A map of the ward, and one bill with all the charges.", screen: <BedsScreen /> },
  { id: "patient", label: "Patient app", title: "Book, wait at home, walk in on time.", text: "Booking, live token, reports and prescription on the phone.", screen: <PatientScreens /> },
];

/** The section heading is passed in so it can share one row with the tabs. */
export function ProductTabs({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  // Links such as #tab-doctor open that tab, from anywhere on the page.
  useEffect(() => {
    const show = (hash: string) => {
      const i = tabs.findIndex((t) => hash === `#tab-${t.id}`);
      if (i >= 0) setActive(i);
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href*='#tab-']");
      if (link) show((link as HTMLAnchorElement).hash);
    };
    show(window.location.hash);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = (next + tabs.length) % tabs.length;
    setActive(i);
    buttons.current[i]?.focus();
  };

  return (
    <>
      <div className="product-head">
        {children}
        <div className="tabs" role="tablist" aria-label="Choose a product" onKeyDown={onKey}>
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { buttons.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-controls={`panel-${t.id}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} className="tab-panel" role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={i !== active}>
          <div className="tab-head">
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </div>
          {t.screen}
        </div>
      ))}
    </>
  );
}
