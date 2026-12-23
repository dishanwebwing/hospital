/**
 * ALL BRAND AND CONTACT DETAILS LIVE HERE.
 * Leave a value as "" until you have the real one: the website then shows a
 * clear placeholder such as [Phone number] instead of a wrong detail.
 */
export const site: Record<"name" | "phone" | "whatsapp" | "email" | "city" | "url", string> = {
  /** Temporary brand name. Change it once here and it changes everywhere. */
  name: "Hospital Management System",

  /** Shown to visitors, for example "+91 98xxx xxxxx". */
  phone: "",

  /** WhatsApp number that receives demo requests, with country code. */
  whatsapp: "",

  /** Contact email. */
  email: "",

  /** City where your office is. */
  city: "",

  /** Final web address, no slash at the end. Used for SEO and sharing links. */
  url: "https://example.com",
};

const digits = (value: string) => value.replace(/\D/g, "");

export const contact = {
  phone: {
    label: site.phone || "[Phone number]",
    href: site.phone ? `tel:${site.phone.replace(/[^\d+]/g, "")}` : null,
  },
  whatsapp: {
    label: site.whatsapp || "[WhatsApp number]",
    href: site.whatsapp ? `https://wa.me/${digits(site.whatsapp)}` : null,
  },
  email: {
    label: site.email || "[Email address]",
    href: site.email ? `mailto:${site.email}` : null,
  },
  city: { label: site.city || "[City]", href: null },
};

/** Opens WhatsApp with the message already written. Without a number,
 *  WhatsApp opens and asks who to send the message to. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${digits(site.whatsapp)}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: "Modules", href: "/#modules" },
  { label: "Product", href: "/#product" },
  { label: "Patient journey", href: "/#journey" },
  { label: "Who it is for", href: "/#who-it-is-for" },
  { label: "Live queue", href: "/#queue" },
  { label: "FAQ", href: "/#faq" },
];
