import { useEffect, useRef, useState } from "react";
import "../styles/navbar.css";

const links = [
  ["experience", "Experience"],
  ["tech-stack", "Toolkit"],
];

export default function NavbarComponent() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        setActive((previous) => {
          if (visible) return visible.target.id;
          return entries.some((entry) => entry.target.id === previous)
            ? ""
            : previous;
        });
      },
      { rootMargin: "-24% 0px -65%" },
    );

    links.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  function closeOnEscape(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <div className="container nav-wrap">
        <a
          className="brand"
          href="#top"
          aria-label="Mohamed Tarek, home"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            mt<span>.</span>
          </span>
          <span className="brand-name">Mohamed Tarek</span>
        </a>
        <nav
          id="site-navigation"
          className={open ? "nav-links is-open" : "nav-links"}
          aria-label="Primary navigation"
        >
          <div className="nav-menu">
            {links.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
          <a
            className="nav-contact"
            href="#contacts"
            onClick={() => setOpen(false)}
          >
            Get in touch
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          aria-controls="site-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"} <span aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
