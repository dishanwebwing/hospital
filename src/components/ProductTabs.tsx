"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AdminScreen, CustomerScreens, HospitalScreen } from "./Screens";

const tabs = [
  { id: "customer", label: "Customer App", title: "Book, wait at home, walk in on time.", text: "Patients choose a doctor and slot, follow the live queue and open their prescription.", screen: <CustomerScreens /> },
  { id: "hospital", label: "Hospital App", title: "One screen for the doctor’s whole day.", text: "See today’s queue and the patient’s details, then call the next person with one tap.", screen: <HospitalScreen /> },
  { id: "admin", label: "Admin Panel", title: "Know what is happening without asking around.", text: "Manage doctors, check appointments and read simple reports.", screen: <AdminScreen /> },
];

export function ProductTabs() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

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
      {tabs.map((t, i) => (
        <div key={t.id} className="tab-panel" role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={i !== active}>
          <div className="tab-head">
            <div>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          </div>
          {t.screen}
        </div>
      ))}
    </>
  );
}
