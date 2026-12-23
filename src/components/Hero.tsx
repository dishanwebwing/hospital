import { ContactValue } from "./ContactValue";

/* The photo files come from scripts/cut-photo.py. */
const set = (name: string, type: string, widths: number[]) => widths.map((w) => `/photo/${name}-${w}.${type} ${w}w`).join(", ");

const small = "(max-width: 30em)";
const large = "(min-width: 30.01em)";
const wideSizes = "(max-width: 63.99em) 1180px, (max-width: 96em) 100vw, 1536px";
const phone = (type: string) => set("phone", type, [400, 540]);
const wide = (type: string) => set("wide", type, [768, 1152, 1536]);

const today = [["Appointments", 48], ["Beds free", 12], ["Lab reports", 9], ["Bills pending", 6]] as const;

export function Hero() {
  return (
    <section className="hero">
      {/* The banner photo is the first picture the browser fetches. */}
      <link rel="preload" as="image" type="image/avif" media={small} imageSrcSet={phone("avif")} imageSizes="100vw" fetchPriority="high" />
      <link rel="preload" as="image" type="image/avif" media={large} imageSrcSet={wide("avif")} imageSizes={wideSizes} fetchPriority="high" />

      <div className="banner navy">
        <div className="wrap">
          <div className="hero-text">
            <h1>Run your whole hospital from one system.</h1>
            <p className="lead">
              Patients, doctors, beds, lab, pharmacy, billing and staff, connected in one place.
            </p>
            <div className="actions">
              <a className="btn btn-yellow" href="#demo">Book a Demo</a>
              <a className="btn btn-line" href="#modules">See All Modules</a>
            </div>
          </div>
        </div>
        <div className="photo-frame">
          {/* Photo and screen share this box, so they always move and scale together. */}
          <div className="photo">
            <picture>
              <source media={small} type="image/avif" srcSet={phone("avif")} sizes="100vw" />
              <source media={small} type="image/webp" srcSet={phone("webp")} sizes="100vw" />
              <source type="image/avif" srcSet={wide("avif")} sizes={wideSizes} />
              <img src="/photo/wide-1152.webp" srcSet={wide("webp")} sizes={wideSizes} width={1536} height={1024} alt="Illustration: a hand holding a phone at a hospital reception desk" fetchPriority="high" />
            </picture>
            <div className="screen" role="img" aria-label="Sample screen. Today: 48 appointments, 12 beds free, 9 lab reports and 6 bills pending.">
              <div className="screen-app">
                <span className="sample">Sample screen</span>
                <p>Today</p>
                <ul>
                  {today.map(([label, value]) => <li key={label}><span>{label}</span><b>{value}</b></li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="strip">
        <ul className="wrap">
          <li className="strip-lead">Talk to us about your hospital</li>
          <li><span>Phone</span> <ContactValue type="phone" /></li>
          <li><span>WhatsApp</span> <ContactValue type="whatsapp" /></li>
          <li><span>Email</span> <ContactValue type="email" /></li>
        </ul>
      </div>
    </section>
  );
}
