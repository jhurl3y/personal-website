import { useEffect, useRef, useState } from "react";
import NorthEast from "@mui/icons-material/NorthEast";
import Menu from "@mui/icons-material/Menu";
import Close from "@mui/icons-material/Close";
import Download from "@mui/icons-material/FileDownloadOutlined";
import { PAGES } from "../../utils/constants";
import ThemeToggle from "../ThemeToggle";
import styles from "./nav.module.css";

export default function Navbar() {
  const [active, setActive] = useState(PAGES[0]);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = PAGES.map((id) => document.getElementById(id));
    const update = () => {
      const threshold = (header.current?.offsetHeight ?? 0) + 32;
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const current = sections.findLast(
        (section) => section && section.getBoundingClientRect().top <= threshold
      );
      setActive(atEnd ? PAGES[PAGES.length - 1] : (current?.id ?? PAGES[0]));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <header
      className={styles.header}
      ref={header}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className={`wrap ${styles.bar}`}>
        <a
          className="monogram"
          href="#home"
          aria-label="James Hurley, home"
          onClick={() => setOpen(false)}
        >
          JH<span>.</span>
        </a>
        <div className={styles.tools}>
          <ThemeToggle />
          <a
            className="button outline"
            href="/cv.pdf"
            download="James-Hurley-CV.pdf"
          >
            Download CV <Download />
          </a>
          <button
            type="button"
            className={`icon-btn ${styles.toggle}`}
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-controls="sections"
            ref={menuButton}
            onClick={() => setOpen(!open)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
        <nav
          id="sections"
          className={styles.links}
          data-open={open}
          aria-label="Main"
          onClick={() => setOpen(false)}
        >
          {PAGES.map((page) => (
            <a
              key={page}
              href={`#${page}`}
              aria-current={page === active ? "location" : undefined}
            >
              {page}
            </a>
          ))}
          <a href="/travel">Travel</a>
          <a
            href="https://blog.jameshurley.ie"
            target="_blank"
            rel="noreferrer"
          >
            Journal <NorthEast />
          </a>
        </nav>
      </div>
    </header>
  );
}
