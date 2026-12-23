"use client";

import { useState } from "react";
import { Art } from "./Art";

const fields = {
  ahead: { label: "Patients ahead of you", min: 0, max: 60 },
  minutes: { label: "Minutes for each patient", min: 1, max: 45 },
} as const;
type Key = keyof typeof fields;

export function formatWait(total: number) {
  if (total === 0) return "No wait";
  const h = Math.floor(total / 60);
  const m = total % 60;
  return [h && `${h} hr`, m && `${m} min`].filter(Boolean).join(" ");
}

export function Calculator() {
  // Kept as text so the number box can be empty while someone is typing.
  const [text, setText] = useState<Record<Key, string>>({ ahead: "8", minutes: "10" });

  const clamp = (key: Key, raw: string) => {
    const { min, max } = fields[key];
    return Math.min(max, Math.max(min, Math.round(Number(raw)) || min));
  };
  const ahead = clamp("ahead", text.ahead);
  const minutes = clamp("minutes", text.minutes);
  const value = { ahead, minutes };

  return (
    <div className="calc-grid">
      <div className="calc-inputs">
        {(Object.keys(fields) as Key[]).map((key) => {
          const { label, min, max } = fields[key];
          const set = (raw: string) => setText((t) => ({ ...t, [key]: raw }));
          return (
            <div className="calc-field" key={key}>
              <label htmlFor={`calc-${key}`}>{label}</label>
              <input
                id={`calc-${key}`}
                className="calc-number"
                type="number"
                inputMode="numeric"
                min={min}
                max={max}
                value={text[key]}
                onChange={(e) => set(e.target.value)}
                onBlur={() => set(String(value[key]))}
              />
              <input
                className="calc-range"
                type="range"
                aria-label={`${label}, slider`}
                min={min}
                max={max}
                value={value[key]}
                style={{ "--fill": `${((value[key] - min) / (max - min)) * 100}%` } as React.CSSProperties}
                onChange={(e) => set(e.target.value)}
              />
              <p className="calc-limits" aria-hidden="true"><span>{min}</span><span>{max}</span></p>
            </div>
          );
        })}
      </div>

      <div className="ticket">
        <div className="ticket-main">
          <p>Estimated wait</p>
          <output htmlFor="calc-ahead calc-minutes" className="calc-result">{formatWait(ahead * minutes)}</output>
          <p>{ahead} {ahead === 1 ? "patient" : "patients"} × {minutes} {minutes === 1 ? "minute" : "minutes"}</p>
        </div>
        <Art name="token" alt="" sizes="11rem" float className="ticket-art" />
        <p className="ticket-foot">This is only an estimate. Real visits can be shorter or longer.</p>
      </div>
    </div>
  );
}
