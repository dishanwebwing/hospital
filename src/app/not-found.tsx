import type { Metadata } from "next";
import { Art } from "@/components/Art";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="lost">
      <div className="wrap lost-grid">
        <div>
          <p className="lost-code">404</p>
          <h1>We could not find this page.</h1>
          <p className="lead">It does not exist or has moved. The homepage shows every module.</p>
          <div className="actions">
            <a className="btn" href="/">Go to the homepage</a>
            <a className="btn btn-line" href="/#demo">Book a Demo</a>
          </div>
        </div>
        <Art name="prescription" alt="A 3D paper with a tick" sizes="17.25rem" />
      </div>
    </section>
  );
}
