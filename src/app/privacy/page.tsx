import type { Metadata } from "next";
import { ContactValue } from "@/components/ContactValue";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How the ${site.name} website handles your details. The website itself does not store them.`,
  alternates: { canonical: "/privacy/" },
};

export default function Privacy() {
  return (
    <article className="wrap prose">
      <h1>Privacy</h1>
      <p className="lead">This website shows our services. It does not store the details you type into it.</p>

      <h2>Demo request form</h2>
      <p>
        When you fill in your name, hospital, city and mobile number and choose modules, your browser puts them into a
        WhatsApp message.
        Nothing is sent until you press send in WhatsApp. This website keeps no copy.
      </p>

      <h2>After you send the message</h2>
      <p>
        We receive your details on WhatsApp and use them only to reply to you and arrange the demo.
        WhatsApp handles the message under its own privacy policy.
      </p>

      <h2>Waiting-time calculator</h2>
      <p>The calculator runs in your browser. The numbers you enter are not sent to us.</p>

      <h2>Cookies and tracking</h2>
      <p>
        We do not use advertising or tracking cookies on this website. The company that hosts the website may keep
        basic technical logs, such as IP addresses, for security.
      </p>

      <h2>Sample screens</h2>
      <p>The product screens on this website use made-up names and numbers. They do not show real patients or a real
        hospital. The photo on the homepage was made with AI. It is not our hospital or a client.</p>

      <h2>Ask us to delete your details</h2>
      <p>
        If you have sent us a message and want us to delete it, contact us by email at <ContactValue type="email" /> or
        by phone at <ContactValue type="phone" />. Our office is in <ContactValue type="city" />.
      </p>
    </article>
  );
}
