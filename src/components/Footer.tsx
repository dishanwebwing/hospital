import { nav, site } from "@/config/site";
import { ContactValue } from "./ContactValue";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer navy">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p>Booking, live queue, prescriptions and more for hospitals and clinics.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Menu</h2>
          <ul className="footer-menu">
            {nav.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}
            <li><a href="/#demo">Book a Demo</a></li>
            <li><a href="/privacy/">Privacy</a></li>
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <dl className="footer-contact">
            <div><dt>Phone</dt><dd><ContactValue type="phone" /></dd></div>
            <div><dt>WhatsApp</dt><dd><ContactValue type="whatsapp" /></dd></div>
            <div><dt>Email</dt><dd><ContactValue type="email" /></dd></div>
            <div><dt>City</dt><dd><ContactValue type="city" /></dd></div>
          </dl>
        </div>
      </div>
      <p className="wrap footer-end">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
