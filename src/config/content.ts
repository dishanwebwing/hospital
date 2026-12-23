import type { ArtName } from "@/components/Art";

export const groups = [
  { id: "care", label: "Patient care" },
  { id: "departments", label: "Departments" },
  { id: "management", label: "Management" },
] as const;
export type Group = (typeof groups)[number]["id"];

/** `short` is used in the demo form. `tone` is the card colour: 0 navy, 1 light sky, 2 sky, 3 white. */
export const modules: { group: Group; art: ArtName; title: string; short: string; text: string; tone: 0 | 1 | 2 | 3 }[] = [
  { group: "care", art: "lock", tone: 1, title: "Registration and records", short: "Registration", text: "Register a patient once and keep their visits, reports and bills together." },
  { group: "care", art: "token", tone: 0, title: "Slot booking and queue", short: "Slot booking", text: "Patients book a time slot, get a token and see the live queue." },
  { group: "care", art: "stethoscope", tone: 2, title: "Doctor and OPD", short: "Doctor (OPD)", text: "The doctor sees the next patient, past visits and reports on one screen." },
  { group: "care", art: "prescription", tone: 0, title: "Digital prescription", short: "Prescription", text: "Clear, typed prescriptions for the patient and the pharmacy." },
  { group: "care", art: "bed", tone: 2, title: "Admission and beds (IPD)", short: "Beds (IPD)", text: "See which beds are free, admit a patient and change their ward." },
  { group: "care", art: "stethoscope", tone: 3, title: "Nursing", short: "Nursing", text: "Nurses note readings, medicines given and care tasks for each patient." },
  { group: "care", art: "ambulance", tone: 1, title: "Emergency and ambulance", short: "Emergency", text: "Record emergency cases and ambulance requests, and act on them first." },
  { group: "departments", art: "lab", tone: 3, title: "Lab and radiology", short: "Lab", text: "Get the test request and add the report to the patient’s record." },
  { group: "departments", art: "pharmacy", tone: 2, title: "Pharmacy", short: "Pharmacy", text: "See the prescription, give the medicine and add it to the bill." },
  { group: "departments", art: "theatre", tone: 3, title: "Operation theatre", short: "Operation theatre", text: "Plan each operation with its date, room, surgeon and team." },
  { group: "management", art: "wallet", tone: 1, title: "Billing and insurance", short: "Billing", text: "Visits, tests, medicines and beds in one bill, with insurance claims." },
  { group: "management", art: "staff", tone: 0, title: "Staff and attendance", short: "Staff", text: "Keep staff details, shifts, attendance and leave in one place." },
  { group: "management", art: "stock", tone: 2, title: "Stock and purchase", short: "Stock", text: "Know what is in stock, what is running low and what you bought." },
  { group: "management", art: "reports", tone: 3, title: "Reports", short: "Reports", text: "Patients, beds and collections for the day, week or month." },
  { group: "management", art: "chat", tone: 1, title: "WhatsApp and email", short: "WhatsApp", text: "Send reminders, report updates and greetings to your patients." },
];

export const journey: { art: ArtName; title: string; text: string }[] = [
  { art: "calendar", title: "Register", text: "Details are taken once." },
  { art: "stethoscope", title: "Doctor", text: "Sees the history and adds notes." },
  { art: "lab", title: "Lab", text: "Gets the test request." },
  { art: "pharmacy", title: "Pharmacy", text: "Gets the prescription." },
  { art: "bed", title: "Bed", text: "Given if the patient stays." },
  { art: "wallet", title: "Bill", text: "All charges come together." },
  { art: "prescription", title: "Discharge", text: "The summary is ready to take home." },
];

export const audiences: { id: string; art: ArtName; title: string; line: string; points: string[]; button: string; tab: string }[] = [
  {
    id: "owners",
    art: "reports",
    title: "Hospital owners",
    line: "Know what is happening without asking around.",
    points: ["Patients, beds, collections", "Status of departments", "Simple daily reports"],
    button: "See the dashboard",
    tab: "dashboard",
  },
  {
    id: "doctors",
    art: "stethoscope",
    title: "Doctors and nurses",
    line: "Give your attention to the patient, not the paperwork.",
    points: ["History and past reports", "Typed prescriptions", "List of admitted patients"],
    button: "See the doctor screen",
    tab: "doctor",
  },
  {
    id: "front-desk",
    art: "wallet",
    title: "Front desk and billing",
    line: "Register, admit and bill without changing software.",
    points: ["Search by name or mobile", "Free beds at a glance", "One bill for all charges"],
    button: "See beds and billing",
    tab: "beds",
  },
  {
    id: "patients",
    art: "chat",
    title: "Patients",
    line: "Spend the wait at home, not in a crowded hall.",
    points: ["Book a time slot", "Follow the live token", "Reports and prescriptions"],
    button: "See the patient app",
    tab: "patient",
  },
];

export const problems: { art: ArtName; title: string; text: string; fix: string }[] = [
  {
    art: "lock",
    title: "Lost files",
    text: "Paper files go missing, and old visits are hard to find.",
    fix: "Visits, reports and bills stay in one patient record.",
  },
  {
    art: "bed",
    title: "Unclear bed status",
    text: "The front desk calls every ward to ask which bed is free.",
    fix: "A bed map shows which beds are free, in use or ready soon.",
  },
  {
    art: "wallet",
    title: "Missed bills",
    text: "A test or medicine is given, but it never reaches the final bill.",
    fix: "Lab, pharmacy and bed charges go into the same bill.",
  },
  {
    art: "stock",
    title: "Medicine stock running out",
    text: "You learn that a medicine is finished when a patient asks for it.",
    fix: "A low-stock list shows what to buy before it runs out.",
  },
  {
    art: "token",
    title: "Long queues",
    text: "Everyone arrives in the morning, takes a paper number and waits together.",
    fix: "Time slots and a live queue spread visits across the day.",
  },
  {
    art: "reports",
    title: "No daily reports",
    text: "The owner waits for someone to add up the day’s numbers.",
    fix: "Patients, beds and collections are on one screen every day.",
  },
];

/** `confirm: true` shows "[To be confirmed]" after the answer and keeps it out of the FAQ data
 *  for Google. Remove it when the answer is right. */
export const faqs: { q: string; a: string; confirm?: boolean }[] = [
  {
    q: "Which modules are there?",
    a: "There are 15, from registration, doctor, beds and nursing to lab, pharmacy, operation theatre, billing, staff, stock and reports.",
  },
  {
    q: "Can we start with a few modules?",
    a: "Yes. For example, begin with registration, doctor and billing, and add beds, lab or pharmacy later.",
    confirm: true,
  },
  {
    q: "Is it useful for a small clinic?",
    a: "Yes. A clinic with one doctor can use registration, the queue, prescriptions and billing.",
  },
  {
    q: "Will you train our staff?",
    a: "Yes. We show each team the screens they will use. In the demo, tell us how many people need training.",
    confirm: true,
  },
  {
    q: "Can we move our old records?",
    a: "Tell us how you keep them today: on paper, in Excel or in other software. We will check what can be moved.",
    confirm: true,
  },
  {
    q: "Is patient data private?",
    a: "The hospital decides which staff can open patient records. Ask us about storage and backups in the demo.",
    confirm: true,
  },
  {
    q: "What about walk-in patients?",
    a: "The front desk can add a walk-in patient and give them a token, so they join the same queue.",
    confirm: true,
  },
  {
    q: "How much does it cost?",
    a: "It depends on the size of your hospital and the modules you choose. Contact us for a plan.",
  },
];
