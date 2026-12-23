/* Product pictures made with HTML and CSS. Every name and number is made up.
   The numbers agree with each other: 50 beds = 36 in use + 2 ready soon + 12 free. */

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

const wards = [["General ward", 18, 24, 5], ["ICU", 6, 8, 2], ["Private rooms", 12, 18, 5]] as const;
const days = [["Wed", 38], ["Thu", 49], ["Fri", 61], ["Sat", 30], ["Mon", 42], ["Tue", 56]] as const;
const departments = [["OPD", "14 waiting"], ["Emergency", "2 patients"], ["Lab", "9 reports ready"], ["Pharmacy", "3 items low"], ["Operation theatre", "1 in use"]] as const;

export function DashboardScreen() {
  return (
    <Laptop title="City branch, today" label="Hospital dashboard. 56 patients today with 48 booked, 12 of 50 beds free, collections of 1,86,400 rupees and 6 bills pending, with beds by ward, patients on the last six days and the status of each department.">
      <div className="d-grid">
        <ul className="d-kpis">
          <li className="is-on"><span>Patients today</span><b>56 <small>48 booked</small></b></li>
          <li><span>Beds free</span><b>12 <small>of 50</small></b></li>
          <li><span>Collections</span><b>₹1,86,400</b></li>
          <li><span>Bills pending</span><b>6</b></li>
        </ul>
        <div className="d-cards">
          <div className="d-card">
            <p className="s-title">Beds by ward</p>
            <ul className="d-wards">
              {wards.map(([name, used, all, free]) => (
                <li key={name}><p><span>{name}</span><b>{free} free</b></p><i><i style={{ width: `${(used / all) * 100}%` }} /></i></li>
              ))}
            </ul>
          </div>
          <div className="d-card">
            <p className="s-title">Patients, last 6 days</p>
            <div className="d-chart">
              {days.map(([d, n]) => <div key={d}><b>{n}</b><i style={{ height: `${(n / 61) * 100}%` }} /><span>{d}</span></div>)}
            </div>
          </div>
          <div className="d-card">
            <p className="s-title">Departments</p>
            <ul className="d-rows">{departments.map(([name, state]) => <li key={name}><span>{name}</span><b>{state}</b></li>)}</ul>
          </div>
        </div>
      </div>
    </Laptop>
  );
}

const admitted = [["G-04", "Ravi S.", "Medicine due 2:00"], ["ICU-2", "Lakshmi P.", "Readings due 1:30"], ["P-07", "Joseph M.", "Going home today"], ["G-12", "Imran K.", "Lab report ready"]] as const;

export function DoctorScreen() {
  return (
    <Laptop title="Dr. Meera, General doctor" label="Doctor screen in three parts: history of patient Asha R. with token 12, a prescription with two sample medicines and a blood test, and a list of four admitted patients with the next task for each.">
      <div className="d-grid">
        <div className="d-cards">
          <div className="d-card">
            <div className="d-patient"><strong>12</strong><div><b>Asha R.</b><span>34 years, female</span></div></div>
            <p className="s-title">Patient history</p>
            <ul className="d-history">
              <li className="is-on"><b>Today</b><span>Fever for two days</span></li>
              <li><b>3 months ago</b><span>Cough and cold</span></li>
              <li><b>Last year</b><span>Health check, 2 reports</span></li>
            </ul>
            <p className="d-note">Allergies: none noted</p>
          </div>
          <div className="d-card">
            <p className="s-title">Prescription</p>
            <div className="s-med"><b>Medicine A</b><span>1 tablet, after food</span><em>Morning</em><em>Night</em></div>
            <div className="s-med"><b>Medicine B</b><span>5 ml, before sleep</span><em>Night</em></div>
            <div className="s-med"><b>Blood test</b><span>Request sent to lab</span></div>
            <div className="s-button is-yellow">Send to pharmacy</div>
          </div>
          <div className="d-card">
            <p className="s-title">Admitted patients</p>
            <ul className="d-admitted">{admitted.map(([bed, name, task]) => <li key={bed}><i>{bed}</i><span><b>{name}</b>{task}</span></li>)}</ul>
          </div>
        </div>
      </div>
    </Laptop>
  );
}

const freeBeds = [3, 9, 14, 17, 22];
const bill = [["Doctor visits", "₹1,500"], ["Bed, 2 days", "₹4,000"], ["Lab tests", "₹1,200"], ["Medicines", "₹850"]] as const;

export function BedsScreen() {
  return (
    <Laptop title="Beds and billing" label="On the left, a map of 24 beds in the general ward: 18 in use, 5 free and 1 ready soon. On the right, the bill of patient Ravi S. in bed G-04 with doctor, bed, lab and medicine charges, a total of 7,550 rupees, 5,000 paid and 2,550 to pay.">
      <div className="d-grid">
        <div className="d-cards is-beds">
          <div className="d-card">
            <div className="bed-head"><p className="s-title">General ward</p><p><span><b>5</b> free</span><span><b>18</b> in use</span><span><b>1</b> ready soon</span></p></div>
            <ul className="bed-map">
              {Array.from({ length: 24 }, (_, i) => i + 1).map((n) => {
                const state = freeBeds.includes(n) ? "Free" : n === 11 ? "Soon" : "In use";
                return <li key={n} className={`${state === "Free" ? "is-free" : state === "Soon" ? "is-soon" : ""} ${n === 4 ? "is-open" : ""}`}><b>{n}</b>{state}</li>;
              })}
            </ul>
          </div>
          <div className="d-card">
            <div className="d-patient"><strong>G-04</strong><div><b>Ravi S.</b><span>Admitted 2 days ago</span></div></div>
            <ul className="d-rows">{bill.map(([item, cost]) => <li key={item}><span>{item}</span><b>{cost}</b></li>)}</ul>
            <ul className="d-rows d-total">
              <li><span>Total</span><b>₹7,550</b></li>
              <li><span>Paid</span><b>₹5,000</b></li>
              <li><span>To pay</span><b>₹2,550</b></li>
            </ul>
            <div className="s-button is-yellow">Print bill</div>
          </div>
        </div>
      </div>
    </Laptop>
  );
}

export function PatientScreens() {
  return (
    <div className="phones" tabIndex={0} role="group" aria-label="Patient app sample screens">
      <Phone label="Choose doctor and slot. Dr. Meera, General doctor, is selected with the 11:15 slot, and a Book slot button.">
        <p className="s-title">Choose doctor</p>
        <div className="s-doc is-on"><i>M</i><div><b>Dr. Meera</b><span>General doctor</span></div></div>
        <div className="s-doc"><i>A</i><div><b>Dr. Arjun</b><span>Child doctor</span></div></div>
        <p className="s-title">Choose slot</p>
        <div className="s-days"><span>Mon<b>14</b></span><span className="is-on">Tue<b>15</b></span><span>Wed<b>16</b></span><span>Thu<b>17</b></span></div>
        <div className="s-slots"><span>10:30</span><span className="is-off">10:45</span><span>11:00</span><span className="is-on">11:15</span><span>11:30</span><span className="is-off">11:45</span></div>
        <div className="s-button">Book slot</div>
      </Phone>

      <Phone label="Live token. Now serving 12, your token 18, expected 11:20 to 11:35.">
        <p className="s-title">Live token</p>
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

      <Phone label="Reports. A blood test and a chest X-ray are ready, and a sugar test is expected tomorrow.">
        <p className="s-title">Reports</p>
        <div className="s-report"><b>Blood test</b><span>Tue 15, Lab</span><em>Ready</em></div>
        <div className="s-report"><b>Chest X-ray</b><span>Tue 15, Radiology</span><em>Ready</em></div>
        <div className="s-report is-wait"><b>Sugar test</b><span>Wed 16, Lab</span><em>Tomorrow</em></div>
        <div className="s-button">Open report</div>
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
