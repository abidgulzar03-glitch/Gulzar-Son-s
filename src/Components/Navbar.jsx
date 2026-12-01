import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { NAV_LINKS } from "../data/site";
import { useScrollLock } from "../hooks/useScrollLock";
import Brand from "./ui/Brand";
import "./Navbar.css";

const DESKTOP_QUERY = "(min-width: 901px)";
const TRIGGER_SECTION_ID = "what-we-do";
const TRIGGER_POINT = 0.6;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFloating, setIsFloating] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useScrollLock(isOpen);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById(TRIGGER_SECTION_ID);
      setIsFloating(
        Boolean(section) &&
          window.scrollY > 0 &&
          section.getBoundingClientRect().top <= window.innerHeight * TRIGGER_POINT,
      );
    };
    const frame = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const handleResize = () => desktop.matches && closeMenu();
    const handleKey = (event) => event.key === "Escape" && closeMenu();
    desktop.addEventListener("change", handleResize);
    window.addEventListener("keydown", handleKey);
    return () => {
      desktop.removeEventListener("change", handleResize);
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  return (
    <header className={`navbar ${isFloating ? "navbar--floating" : ""}`}>
      <div className="navbar__inner">
        <Brand onClick={closeMenu} />

        <nav id="site-menu" className={`navbar__links ${isOpen ? "is-open" : ""}`} aria-label="Main">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={closeMenu}>
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className={`navbar__toggle ${isOpen ? "is-open" : ""}`}
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="site-menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`navbar__overlay ${isOpen ? "is-open" : ""}`} onClick={closeMenu} aria-hidden="true" />
    </header>
  );
}
