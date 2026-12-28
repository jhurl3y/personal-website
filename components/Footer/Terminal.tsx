import { useEffect, useRef, useState } from "react";
import TerminalIcon from "@mui/icons-material/Terminal";
import styles from "./footer.module.css";
const links: Record<string, [string, string]> = {
  projects: ["#projects", "Things I’ve built"],
  travel: ["/travel", "Travel globe"],
  blog: ["https://blog.jameshurley.ie", "Writing and photos"],
  github: ["https://github.com/jhurl3y", "GitHub"],
  contact: ["#contact", "Get in touch"],
};
const help = "Try whoami, ls, travel, blog, github, contact, clear or exit.";
export default function Terminal() {
  const modal = useRef<HTMLDialogElement>(null);
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  useEffect(() => {
    const open = (e: KeyboardEvent) => {
      if (
        e.key === "\u0060" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !(e.target as HTMLElement)?.closest(
          "input,textarea,select,[contenteditable]"
        ) &&
        !document.querySelector("dialog[open]")
      ) {
        e.preventDefault();
        modal.current?.showModal();
      }
    };
    document.addEventListener("keydown", open);
    return () => document.removeEventListener("keydown", open);
  }, []);
  return (
    <>
      <button
        type="button"
        aria-label="Open terminal"
        title="Terminal (`)"
        className="icon-btn"
        onClick={() => modal.current?.showModal()}
      >
        <TerminalIcon fontSize="small" />
      </button>
      <dialog
        ref={modal}
        aria-label="Portfolio terminal"
        className={styles.terminal}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div>
          <strong>james@galway ~</strong>
          <button
            className={styles.close}
            aria-label="Close terminal"
            onClick={() => modal.current?.close()}
          >
            ×
          </button>
          <p>{help}</p>
          <div aria-live="polite">
            {history.map((line, i) => (
              <div key={i}>
                $ {line}
                <br />
                {line === "whoami"
                  ? "James Hurley, engineer in San Francisco."
                  : line === "help"
                    ? help
                    : line === "ls" || Object.hasOwn(links, line)
                      ? Object.entries(links)
                          .filter(([id]) => line === "ls" || id === line)
                          .map(([id, [url, label]]) => (
                            <a
                              key={id}
                              href={url}
                              onClick={() => modal.current?.close()}
                            >
                              {label} ↗
                            </a>
                          ))
                      : "Unknown command. Try help."}
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const cmd = command.trim().toLowerCase();
              setCommand("");
              if (cmd === "exit") modal.current?.close();
              else if (cmd === "clear") setHistory([]);
              else if (cmd) setHistory([...history.slice(-2), cmd]);
            }}
          >
            <label>
              ${" "}
              <input
                autoFocus
                aria-label="Terminal command"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                value={command}
                maxLength={50}
                onChange={(e) => setCommand(e.target.value)}
              />
            </label>
          </form>
        </div>
      </dialog>
    </>
  );
}
