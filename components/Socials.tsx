import GitHub from "@mui/icons-material/GitHub";
import LinkedIn from "@mui/icons-material/LinkedIn";
import X from "@mui/icons-material/X";

export default function Socials() {
  return (
    <div className="socials">
      <a
        className="icon-btn"
        href="https://github.com/jhurl3y"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <GitHub />
      </a>
      <a
        className="icon-btn"
        href="https://www.linkedin.com/in/jhurley1/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <LinkedIn />
      </a>
      <a
        className="icon-btn"
        href="https://twitter.com/hurley_19"
        target="_blank"
        rel="noreferrer"
        aria-label="X (Twitter)"
      >
        <X fontSize="small" />
      </a>
    </div>
  );
}
