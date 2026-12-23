import { Art } from "@/components/Art";
import { Calculator } from "@/components/Calculator";
import { Clouds } from "@/components/Clouds";
import { ContactValue } from "@/components/ContactValue";
import { DemoForm } from "@/components/DemoForm";
import { Faq } from "@/components/Faq";
import { FeatureSlider } from "@/components/FeatureSlider";
import { Problems } from "@/components/Problems";
import { ProductTabs } from "@/components/ProductTabs";
import { audiences, faqs, steps } from "@/config/content";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1><span>Less waiting.</span> <span>Better care.</span></h1>
            <p className="lead">
              Let patients book a slot, follow the queue from home and walk in when it is their turn. Your team runs the
              whole hospital from one system.
            </p>
            <div className="actions">
              <a className="btn" href="#demo">Book a Demo</a>
              <a className="btn btn-line" href="#how-it-works">See How It Works</a>
            </div>
          </div>
          <div className="hero-art">
            <Clouds />
            <Art name="hero" alt="3D hospital building with a calendar, a message with a bell, a queue token with a clock and an ambulance" sizes="(max-width: 60em) 88vw, 38rem" float eager />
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

      <section className="section" id="problem">
        <div className="wrap problem-grid">
          <div data-reveal>
            <h2>Why wait hours for a <span className="nowrap">10-minute</span> visit?</h2>
            <p className="lead">
              Patients come early because nobody can tell them when their turn will be. The hall fills up, the front desk
              gets busy and everyone leaves tired.
            </p>
            <p className="lead">When people can see the queue on their phone, they can come closer to their turn.</p>
          </div>
          <figure className="visit" data-reveal data-progress>
            <div role="img" aria-label="Example: in a usual visit most of the time is spent waiting at the hospital and a small part with the doctor. With a slot and live token, most of the waiting happens at home.">
              <p>A usual visit</p>
              <div className="visit-bar"><i className="v-hall" style={{ flexGrow: 9 }}><span>Waiting in the hall</span></i><i className="v-doctor" style={{ flexGrow: 1 }} /></div>
              <p>With a slot and a live token</p>
              <div className="visit-bar"><i className="v-home" style={{ flexGrow: 7.5 }}><span>At home</span></i><i className="v-hall" style={{ flexGrow: 1.5 }} /><i className="v-doctor" style={{ flexGrow: 1 }} /></div>
              <ul>
                <li><i className="v-hall" />Waiting at the hospital</li>
                <li><i className="v-home" />Time at home</li>
                <li><i className="v-doctor" />With the doctor</li>
              </ul>
            </div>
            <figcaption>Example to explain the idea. Not measured results.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section features" id="features">
        <FeatureSlider />
      </section>

      <section className="section navy" id="product">
        <div className="wrap">
          <div className="product-head" data-reveal>
            <h2>See what your patients and staff will see.</h2>
          </div>
          <ProductTabs />
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="wrap">
          <h2 data-reveal>From booking to prescription in four steps.</h2>
          <ol className="steps" data-progress>
            {steps.map((s, i) => (
              <li key={s.title} style={{ "--i": i } as React.CSSProperties}>
                <Art name={s.art} alt="" sizes="(max-width: 60em) 8rem, 13rem" />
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

      <section className="section sky" id="who-it-is-for">
        <div className="wrap">
          <h2 className="center" data-reveal>Good for everyone in the building.</h2>
          <div className="who">
            {audiences.map((a) => (
              <article key={a.title} className="who-card" data-reveal>
                <Art name={a.art} alt="" sizes="13rem" float />
                <h3>{a.title}</h3>
                <p>{a.line}</p>
                <ul>{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="problems">
        <div className="wrap">
          <h2 data-reveal>Which of these happen at your hospital?</h2>
          <Problems />
        </div>
      </section>

      <section className="section navy" id="calculator">
        <div className="wrap">
          <div className="calc-head" data-reveal>
            <h2>How long will the wait be?</h2>
            <p className="lead">Move the sliders to match your waiting hall. The numbers stay in your browser.</p>
          </div>
          <Calculator />
        </div>
      </section>

      <section className="section" id="many-hospitals">
        <div className="wrap">
          <div className="platform" data-reveal>
            <div>
              <h2>One platform, many hospitals.</h2>
              <p className="lead">
                Run one clinic or a group of hospitals. Each hospital keeps its own doctors, queues and records, and the
                owner can see them all.
              </p>
              <a className="btn" href="#demo">Contact us for a plan</a>
            </div>
            <Art name="hospital" alt="3D hospital building" sizes="(max-width: 60em) 75vw, 30rem" float />
          </div>
        </div>
      </section>

      <section className="section soft" id="faq">
        <div className="wrap faq-grid">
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
              <li><b>Send your details</b>It takes four short answers.</li>
              <li><b>Tell us your problem</b>Queues, billing, records, or something else.</li>
              <li><b>See it working</b>We show you the parts that matter to you.</li>
            </ol>
          </div>
          <DemoForm />
        </div>
      </section>

      <section className="final navy">
        <div className="wrap final-grid">
          <div data-reveal>
            <h2>Give your patients their time back.</h2>
            <div className="actions">
              <a className="btn btn-yellow" href="#demo">Book a Demo</a>
              <a className="btn btn-line" href="#product">See the product</a>
            </div>
          </div>
          <div className="arch arch-sky final-art">
            <Art name="ambulance" alt="3D ambulance" sizes="(max-width: 60em) 60vw, 22rem" float />
          </div>
        </div>
      </section>
    </>
  );
}
