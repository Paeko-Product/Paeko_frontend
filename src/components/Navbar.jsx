
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["Rates", "#rates"],
  ["How it works", "#how-it-works"],
  ["About", "#about"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">

        {/* Official Paeko Logo */}
        <a className="brand" href="#home" aria-label="Paeko home">
          <img
            src="/images/paeko-logo.png"
            alt="Paeko"
            className="brand-logo"
          />
        </a>

        {/* Navigation Links */}
        <nav
          className={`nav-links ${open ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map(([title, href]) => (
            <a
              href={href}
              key={title}
              onClick={() => setOpen(false)}
            >
              {title}
            </a>
          ))}

          <a className="mobile-login" href="/signin" onClick={() => setOpen(false)}>
            Log in
          </a>
        </nav>

        {/* Navigation Actions */}
        <div className="nav-cta">
          <a href="/signin" className="login-link">
            Log in
          </a>

          <a className="btn btn-blue btn-sm" href="#calculator">
            Get started <ArrowRight size={16} />
          </a>
        </div>

        {/* Mobile Menu */}
        <button
          className="menu-btn"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}
