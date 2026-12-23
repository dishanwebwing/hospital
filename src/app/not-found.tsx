import type { Metadata } from "next";
import { Art } from "@/components/Art";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="lost">
      <div className="wrap lost-grid">
        <div>
          <p className="lost-code">404</p>
          <h1>This token is not in the queue.</h1>
          <p className="lead">The page you are looking for does not exist or has moved.</p>
          <div className="actions">
            <a className="btn" href="/">Go to the homepage</a>
            <a className="btn btn-line" href="/#demo">Book a Demo</a>
          </div>
        </div>
        <div className="arch arch-white">
          <Art name="token" alt="A 3D queue token with a clock" sizes="(max-width: 60em) 60vw, 24rem" float eager />
        </div>
      </div>
    </section>
  );
}
