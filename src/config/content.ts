import type { ArtName } from "@/components/Art";
import { site } from "./site";

export const features: { art: ArtName; title: string; text: string }[] = [
  { art: "calendar", title: "Slot booking", text: "Patients choose a doctor, a day and a time slot before they leave home." },
  { art: "token", title: "Live queue and expected time", text: "Patients see the token being served now and the time their turn is expected." },
  { art: "stethoscope", title: "Doctor screen", text: "The doctor sees the next patient, their history and today’s queue on one screen." },
  { art: "prescription", title: "Digital prescription", text: "Clear, typed prescriptions that patients can open again whenever they need them." },
  { art: "chat", title: "WhatsApp and email messages", text: "Send reminders, offers and festival greetings to your patients from one place." },
  { art: "lock", title: "Patient records and privacy", text: "Keep each patient’s records together and choose which staff can open them." },
  { art: "wallet", title: "Billing", text: "Make bills for visits, tests and medicines, and see what is still to be paid." },
  { art: "lab", title: "Lab", text: "Send test requests to the lab and add the report to the patient’s record." },
  { art: "pharmacy", title: "Pharmacy", text: "The pharmacy sees the prescription and keeps track of medicines in stock." },
  { art: "ambulance", title: "Emergency and ambulance", text: "Record emergency cases and ambulance requests so your team can act on them first." },
  { art: "reports", title: "Reports", text: "See patients, appointments and billing for the day, week or month in simple charts." },
];

export const steps: { art: ArtName; title: string; text: string }[] = [
  { art: "calendar", title: "Book", text: "The patient picks a doctor and a time slot from their phone." },
  { art: "token", title: "Token", text: "They get a token and follow the live queue from home." },
  { art: "stethoscope", title: "Doctor", text: "They arrive near their turn. The doctor already has their details." },
  { art: "prescription", title: "Prescription", text: "The prescription is saved and ready to open on their phone." },
];

export const audiences: { art: ArtName; title: string; line: string; points: string[] }[] = [
  {
    art: "chat",
    title: "Patients",
    line: "Spend the wait at home, not in a crowded hall.",
    points: ["Book without calling the front desk", "Know when to leave home", "Keep every prescription in one place"],
  },
  {
    art: "stethoscope",
    title: "Doctors",
    line: "Give your attention to the patient, not the paperwork.",
    points: ["See who is next at a glance", "Open past visits in seconds", "Call the next patient with one tap"],
  },
  {
    art: "hospital",
    title: "Hospitals",
    line: "Run the front desk, doctors and billing together.",
    points: ["A calmer waiting area", "Fewer “when is my turn?” questions", "Simple reports for the owner"],
  },
];

export const problems: { art: ArtName; title: string; text: string; fix: string }[] = [
  {
    art: "calendar",
    title: "Long queues",
    text: "Everyone arrives in the morning, takes a paper number and waits together.",
    fix: "Time slots spread visits across the day, so fewer people wait at once.",
  },
  {
    art: "token",
    title: "Unclear timing",
    text: "Patients keep asking the front desk when their turn will come.",
    fix: "Each patient sees the live token number and an expected time on their phone.",
  },
  {
    art: "chat",
    title: "Missed appointments",
    text: "Patients forget their visit and the doctor’s slot stays empty.",
    fix: "WhatsApp and email reminders go out before the visit.",
  },
  {
    art: "prescription",
    title: "Lost prescriptions",
    text: "Paper slips get lost, and handwriting can be hard to read.",
    fix: "Typed prescriptions stay with the patient’s record and can be opened again.",
  },
  {
    art: "lock",
    title: "Manual registers",
    text: "Finding one old entry means turning pages while patients wait.",
    fix: "Search by name or mobile number, and choose which staff can see the records.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: `What does ${site.name} do?`,
    a: "It helps a hospital or clinic manage appointments, the live queue, doctor visits, prescriptions, billing, lab, pharmacy and reports in one place.",
  },
  {
    q: "Is it for small clinics or big hospitals?",
    a: "Both. A clinic with one doctor can use the booking and queue, and a larger hospital can use more departments. Groups with more than one hospital can also use it.",
  },
  {
    q: "How does the live queue work?",
    a: "Each booked patient gets a token. When the doctor taps “Done & Call Next”, the queue moves forward and waiting patients see the new number on their phone.",
  },
  {
    q: "Is the expected time exact?",
    a: "No. It is an estimate based on the queue. Some visits take longer and emergencies come first, so we show a time range instead of one fixed time.",
  },
  {
    q: "Can we add patients who walk in without booking?",
    a: "That is a common need, so tell us how your front desk handles walk-in patients today. We will show you in the demo how they fit into the same queue.",
  },
  {
    q: "Who can see patient records?",
    a: "The hospital decides which staff can open them. In the demo you can ask us how records are stored, who has access and how backups are handled.",
  },
  {
    q: "Do we have to use every feature from the first day?",
    a: "No. Tell us your biggest problem first. For example, you could begin with booking and the queue, and look at billing, lab and pharmacy later.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on the size of your hospital and the features you need. Contact us for a plan and we will discuss it with you.",
  },
];
