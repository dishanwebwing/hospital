/* Product pictures made with HTML and CSS. Every name and number is made up. */

import type { ReactNode } from "react";

function Phone({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="device">
      <div className="phone" role="img" aria-label={`Sample screen. ${label}`}>
        <div className="phone-screen"><span className="sample">Sample screen</span>{children}</div>
      </div>
    </figure>
  );
}

function Laptop({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <figure className="device">
      <div role="img" aria-label={`Sample screen. ${label}`}>
        <div className="laptop">
          <div className="laptop-screen">
            <div className="app-bar"><b>{title}</b><span className="sample">Sample screen</span></div>
            {children}
          </div>
        </div>
        <div className="laptop-base" />
      </div>
    </figure>
  );
}

export function CustomerScreens() {
  return (
    <div className="phones" tabIndex={0} role="group" aria-label="Customer App sample screens">
      <Phone label="Choose doctor and slot. Dr. Meera, General doctor, is selected with the 11:15 slot, and a Book slot button.">
        <p className="s-title">Choose doctor</p>
        <div className="s-doc is-on"><i>M</i><div><b>Dr. Meera</b><span>General doctor</span></div></div>
        <div className="s-doc"><i>A</i><div><b>Dr. Arjun</b><span>Child doctor</span></div></div>
        <p className="s-title">Choose slot</p>
        <div className="s-days"><span>Mon<b>14</b></span><span className="is-on">Tue<b>15</b></span><span>Wed<b>16</b></span><span>Thu<b>17</b></span></div>
        <div className="s-slots"><span>10:30</span><span className="is-off">10:45</span><span>11:00</span><span className="is-on">11:15</span><span>11:30</span><span className="is-off">11:45</span></div>
        <div className="s-button">Book slot</div>
      </Phone>

      <Phone label="Live queue. Now serving 12, your token 18, expected 11:20 to 11:35.">
        <p className="s-title">Live queue</p>
        <div className="s-token">
          <span>Your token</span>
          <strong>18</strong>
          <div className="s-token-cut" />
          <span>Expected</span>
          <b>11:20 to 11:35</b>
        </div>
        <div className="s-now"><span>Now serving</span><b>12</b></div>
        <div className="s-line">{[12, 13, 14, 15, 16, 17, 18].map((n) => <i key={n} className={n === 12 ? "is-now" : n === 18 ? "is-you" : ""}>{n}</i>)}</div>
        <p className="s-note">Dr. Meera, General doctor</p>
        <p className="s-note">You can wait at home for now.</p>
      </Phone>

      <Phone label="Prescription from Dr. Meera for Asha R. listing two sample medicines with times, and a next visit.">
        <p className="s-title">Prescription</p>
        <div className="s-paper">
          <b>Dr. Meera</b><span>Tue 15, for Asha R.</span>
          <div className="s-med"><b>Medicine A</b><span>1 tablet, after food</span><em>Morning</em><em>Night</em></div>
          <div className="s-med"><b>Medicine B</b><span>5 ml, before sleep</span><em>Night</em></div>
          <div className="s-med"><b>Advice</b><span>Rest and drink water</span></div>
          <p>Next visit: after 7 days</p>
        </div>
        <div className="s-button">Save to phone</div>
      </Phone>
    </div>
  );
}

const queue = [
  [12, "Asha R.", "With doctor"],
  [13, "Imran K.", "Waiting"],
  [14, "Joseph M.", "Waiting"],
  [15, "Lakshmi P.", "On the way"],
  [16, "Ravi S.", "On the way"],
] as const;

export function HospitalScreen() {
  return (
    <Laptop title="Dr. Meera" label="Doctor screen with today’s queue on the left, details of patient Asha R. with token 12 on the right, and a Done and Call Next button.">
      <div className="h-grid">
        <div>
          <p className="s-title">Today’s queue</p>
          <ul className="h-queue">
            {queue.map(([n, name, state]) => (
              <li key={n} className={n === 12 ? "is-on" : ""}><b>{n}</b><span>{name}</span><em>{state}</em></li>
            ))}
          </ul>
        </div>
        <div className="h-patient">
          <div className="h-top"><strong>12</strong><div><b>Asha R.</b><span>34 years, female</span></div></div>
          <dl>
            <div><dt>Reason for visit</dt><dd>Fever for two days</dd></div>
            <div><dt>Last visit</dt><dd>3 months ago</dd></div>
            <div><dt>Allergies</dt><dd>None noted</dd></div>
            <div><dt>Lab report</dt><dd>1 new report</dd></div>
          </dl>
          <div className="h-actions"><span className="s-button is-line">Write prescription</span><span className="s-button is-yellow">Done &amp; Call Next</span></div>
        </div>
      </div>
    </Laptop>
  );
}

const week = [["Mon", 42], ["Tue", 56], ["Wed", 38], ["Thu", 49], ["Fri", 61], ["Sat", 30]] as const;

export function AdminScreen() {
  return (
    <Laptop title="Admin" label="Admin screen with a list of doctors, today’s appointments, and a simple bar chart of patients seen each day this week.">
      <div className="a-grid">
        <div className="a-card">
          <p className="s-title">Doctors</p>
          <ul className="a-list">
            <li><i>M</i><span><b>Dr. Meera</b>General doctor</span><em>In clinic</em></li>
            <li><i>A</i><span><b>Dr. Arjun</b>Child doctor</span><em>In clinic</em></li>
            <li><i>N</i><span><b>Dr. Nisha</b>Skin doctor</span><em>From 4:00</em></li>
          </ul>
        </div>
        <div className="a-card">
          <p className="s-title">Patients this week</p>
          <div className="a-chart">
            {week.map(([d, n]) => <div key={d}><b>{n}</b><i style={{ height: `${(n / 61) * 100}%` }} /><span>{d}</span></div>)}
          </div>
        </div>
        <div className="a-card a-wide">
          <p className="s-title">Appointments</p>
          <ul className="a-rows">
            <li><b>11:15</b><span>Asha R.</span><span>Dr. Meera</span><em>With doctor</em></li>
            <li><b>11:20</b><span>Kabir T.</span><span>Dr. Arjun</span><em>Waiting</em></li>
            <li><b>11:30</b><span>Imran K.</span><span>Dr. Meera</span><em>Waiting</em></li>
          </ul>
        </div>
      </div>
    </Laptop>
  );
}
