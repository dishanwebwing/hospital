import { Art } from "@/components/Art";
import { Calculator } from "@/components/Calculator";
import { ContactValue } from "@/components/ContactValue";
import { DemoForm } from "@/components/DemoForm";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Modules } from "@/components/Modules";
import { Problems } from "@/components/Problems";
import { ProductTabs } from "@/components/ProductTabs";
import { audiences, faqs, journey, modules } from "@/config/content";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  name: "Hospital Management System: questions hospitals ask us",
  // Answers still waiting for confirmation are not given to Google.
  mainEntity: faqs.filter((f) => !f.confirm).map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section" id="problem">
        <div className="wrap problem-grid">
          <div data-reveal>
            <h2>Still running on registers, calls and separate software?</h2>
            <p className="lead">
              The front desk writes one register, the lab keeps another and the bill is made somewhere else. Staff type the
              same details again, and the owner has to call each department for an answer.
            </p>
            <p className="lead">With one shared patient record, every department works from the same page.</p>
          </div>
          <figure className="compare" data-reveal>
            <div className="compare-now">
              <p>Now: separate registers</p>
              <ul>
                <li>Front desk register</li>
                <li>Lab software</li>
                <li>Pharmacy notebook</li>
                <li>Bill book</li>
                <li>Calls to wards</li>
              </ul>
            </div>
            <div className="compare-one">
              <p>With us: one patient record</p>
              <ul>
                <li>Registration</li>
                <li>Doctor</li>
                <li>Lab</li>
                <li>Pharmacy</li>
                <li>Beds</li>
                <li>Billing</li>
              </ul>
            </div>
          </figure>
        </div>
      </section>

      <section className="section soft" id="modules">
        <div className="wrap">
          <div className="split-head">
            <h2 data-reveal>Everything your hospital runs on, in one place.</h2>
            <p className="lead" data-reveal>{modules.length} modules that share one patient record, so nobody has to type the same details twice.</p>
          </div>
          <Modules />
        </div>
      </section>

      <section className="section navy" id="product">
        <div className="wrap">
          <ProductTabs>
            <h2 data-reveal>Look inside the system.</h2>
          </ProductTabs>
        </div>
      </section>

      <section className="section" id="journey">
        <div className="wrap">
          <h2 data-reveal>One patient, every department.</h2>
          <ol className="steps" data-progress>
            {journey.map((s, i) => (
              <li key={s.title} style={{ "--i": i } as React.CSSProperties}>
                <Art name={s.art} alt="" sizes="6.75rem" />
                <div className="step-line" aria-hidden="true"><i /><b>{i + 1}</b></div>
                <div className="step-text">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section navy" id="who-it-is-for">
        <div className="wrap">
          <h2 className="center" data-reveal>Good for everyone in the building.</h2>
          <div className="who">
            {audiences.map((a) => (
              <article key={a.id} id={a.id} className="who-card" data-reveal>
                <Art name={a.art} alt="" sizes="10rem" className="lit" />
                <h3>{a.title}</h3>
                <p>{a.line}</p>
                <ul>{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <a className="btn btn-line btn-small" href={`#tab-${a.tab}`}>{a.button}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="problems">
        <div className="wrap">
          <Problems>
            <h2 data-reveal>Which of these happen at your hospital?</h2>
          </Problems>
        </div>
      </section>

      <section className="section navy" id="queue">
        <div className="wrap calc-grid">
          <div className="calc-head" data-reveal>
            <h2>Slot booking and live queue</h2>
            <p className="lead">
              Patients pick a time slot, get a token and follow the queue on their phone. Move the sliders to see how long a
              wait can be.
            </p>
          </div>
          <Calculator />
        </div>
      </section>

      <section className="section" id="many-hospitals">
        <div className="wrap">
          <div className="band" data-reveal>
            <div>
              <h2>One owner, many hospitals.</h2>
              <p className="lead">
                Each branch keeps its own doctors, patients and records. The owner can see all the branches together.
              </p>
              <a className="btn" href="#demo">Contact us for a plan</a>
            </div>
            <Art name="hospital" alt="3D hospital building" sizes="(max-width: 48em) 14rem, 17.25rem" />
          </div>
        </div>
      </section>

      <section className="section soft" id="faq">
        <div className="wrap">
          <div className="faq-head" data-reveal>
            <h2>Questions hospitals ask us</h2>
            <p className="lead">Want to ask something else? Call <ContactValue type="phone" /></p>
          </div>
          <Faq />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </section>

      <section className="section bright" id="demo">
        <div className="wrap demo-grid">
          <div data-reveal>
            <h2>See it with your own hospital in mind.</h2>
            <p className="lead">Tell us who you are. We will reply on WhatsApp to fix a time for the demo.</p>
            <ol className="demo-steps">
              <li><b>Send your details</b>Four short answers about you.</li>
              <li><b>Choose what you need</b>One module or the whole hospital.</li>
              <li><b>See it working</b>We show you the parts that matter to you.</li>
            </ol>
          </div>
          <DemoForm />
        </div>
      </section>

      <section className="section final navy">
        <div className="wrap" data-reveal>
          <Art name="ambulance" alt="3D ambulance" sizes="10.75rem" className="lit" />
          <h2>Bring your whole hospital together.</h2>
          <a className="btn btn-yellow" href="#demo">Book a Demo</a>
        </div>
      </section>
    </>
  );
}
