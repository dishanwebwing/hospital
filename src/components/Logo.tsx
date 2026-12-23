import { site } from "@/config/site";

export function Logo() {
  return (
    <a className="logo" href="/" aria-label={`${site.name}, home`}>
      <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
        <path className="logo-token" d="M9 2h22a7 7 0 0 1 7 7v6a5 5 0 0 0 0 10v6a7 7 0 0 1-7 7H9a7 7 0 0 1-7-7v-6a5 5 0 0 0 0-10V9a7 7 0 0 1 7-7Z" />
        <path className="logo-plus" d="M17 11.500a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V17h5.500a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H23v5.500a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V23h-5.500a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2H17Z" />
      </svg>
      <span>{site.name}</span>
    </a>
  );
}
