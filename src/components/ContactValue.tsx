import { contact } from "@/config/site";

export function ContactValue({ type }: { type: keyof typeof contact }) {
  const { label, href } = contact[type];
  if (!href) return <span className={label.startsWith("[") ? "placeholder" : undefined}>{label}</span>;
  return <a href={href} {...(type === "whatsapp" ? { target: "_blank", rel: "noopener" } : {})}>{label}</a>;
}
