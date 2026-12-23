"use client";

import { useEffect, useRef } from "react";
import { nav } from "@/config/site";
import { ContactValue } from "./ContactValue";
import { Logo } from "./Logo";

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(() => {
    // Close the mobile menu if the window grows to the desktop layout.
    const wide = window.matchMedia("(min-width: 64em)");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Logo />
        <nav className="nav" aria-label="Main">
          {nav.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="btn btn-small header-cta" href="/#demo">Book a Demo</a>
        <button className="burger" type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <span /><span />
        </button>
      </div>

      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="wrap header-row">
          <Logo />
          <button className="burger is-open" type="button" aria-label="Close menu" onClick={close}><span /><span /></button>
        </div>
        <nav className="wrap menu-links" aria-label="Mobile">
          {nav.map((item) => <a key={item.href} href={item.href} onClick={close}>{item.label}</a>)}
        </nav>
        <div className="wrap menu-foot">
          <a className="btn btn-yellow" href="/#demo" onClick={close}>Book a Demo</a>
          <p>Call us: <ContactValue type="phone" /></p>
        </div>
      </dialog>
    </header>
  );
}
