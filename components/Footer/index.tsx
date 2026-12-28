import Terminal from "./Terminal";
import ArrowUpward from "@mui/icons-material/ArrowUpward";
import { useIsClient } from "../../utils/useIsClient";
import Socials from "../Socials";
import SmoothAnchor from "../Navbar/smoothAnchor";
import styles from "./footer.module.css";

export default function Footer() {
  const year = useIsClient() ? new Date().getFullYear() : null;
  return (
    <footer className={`wrap ${styles.footer}`}>
      <p>
        © {year} James Hurley <Terminal />
      </p>
      <Socials />
      <SmoothAnchor
        href="#home"
        offset={() => document.querySelector("header")?.offsetHeight ?? 0}
        sx={{
          color: "inherit",
          fontSize: "14px",
          textDecoration: "none",
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        Back to top <ArrowUpward fontSize="small" />
      </SmoothAnchor>
    </footer>
  );
}
