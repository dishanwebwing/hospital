import { contact, site } from "@/config/site";
import { ContactValue } from "./ContactValue";
import { Logo } from "./Logo";

/* Only sections and pages that exist on this website. */
const columns = [
  {
    title: "Modules",
    links: [["All modules", "/#modules"], ["Patient care", "/#modules-care"], ["Departments", "/#modules-departments"], ["Management", "/#modules-management"], ["Product screens", "/#product"]],
  },
  {
    title: "Who it is for",
    links: [["Hospital owners", "/#owners"], ["Doctors and nurses", "/#doctors"], ["Front desk and billing", "/#front-desk"], ["Patients", "/#patients"], ["Many hospitals", "/#many-hospitals"]],
  },
  {
    title: "Help",
    links: [["Patient journey", "/#journey"], ["Common problems", "/#problems"], ["Waiting-time calculator", "/#queue"], ["FAQ", "/#faq"], ["Book a Demo", "/#demo"]],
  },
];

function ContactButton({ type, text }: { type: "phone" | "whatsapp"; text: string }) {
  const { label, href } = contact[type];
  if (!href) return <span className="btn btn-line btn-small is-empty">{text} <span className="placeholder">{label}</span></span>;
  return <a className="btn btn-line btn-small" href={href} {...(type === "whatsapp" ? { target: "_blank", rel: "noopener" } : {})}>{text}</a>;
}

export function Footer() {
  return (
    <footer className="footer navy">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Logo />
            <p>One system for patients, departments and management.</p>
          </div>
          <div className="footer-buttons">
            <ContactButton type="phone" text="Call" />
            <ContactButton type="whatsapp" text="WhatsApp" />
            <a className="btn btn-yellow btn-small" href="/#demo">Book a Demo</a>
          </div>
        </div>
        <div className="footer-columns">
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>{links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
            </nav>
          ))}
          <div className="footer-contact">
            <h2>Contact</h2>
            <dl>
              <div><dt>Phone</dt><dd><ContactValue type="phone" /></dd></div>
              <div><dt>WhatsApp</dt><dd><ContactValue type="whatsapp" /></dd></div>
              <div><dt>Email</dt><dd><ContactValue type="email" /></dd></div>
              <div><dt>City</dt><dd><ContactValue type="city" /></dd></div>
            </dl>
          </div>
        </div>
        <div className="footer-end">
          <p>© {new Date().getFullYear()} {site.name}. The banner photo is an illustration.</p>
          <a href="/privacy/">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
