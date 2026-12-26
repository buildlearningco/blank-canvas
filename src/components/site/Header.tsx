import { useState } from "react";

import { nav } from "@/content/site";

import { Mark } from "./shared";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header" data-open={open}>
      <a className="brand" href="#top" aria-label="Aerythm, back to top">
        <Mark size={26} />
        <span>Aerythm</span>
      </a>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-nav" aria-label="Main">
        {nav.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
