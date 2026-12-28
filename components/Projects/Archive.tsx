import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./projects.module.css";

const work = [
  ["2021", "Garmin API", "An interactive 5K with sample splits", "#running"],
  [
    "2019",
    "Gym Class Finder",
    "Watch the original iPhone demo",
    "https://github.com/jhurl3y/GymClassFinder/blob/master/docs/iphone.gif",
  ],
  [
    "2018",
    "Code Ninja",
    "A notes app for an Android talk",
    "https://github.com/jhurl3y/CodeNinjaApp",
  ],
  [
    "2015",
    "EngSoc card scanner",
    "Watch the Galway demo",
    "https://www.youtube.com/watch?v=6YqNerpiGpM",
  ],
];
export default function Archive() {
  const [amount, setAmount] = useState(0);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    function reveal() {
      if (window.location.hash === "#archive") setExpanded(true);
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return (
    <div className={styles.archive} id="archive">
      <button
        className={styles.toggle}
        type="button"
        aria-expanded={expanded}
        aria-controls="older-projects"
        onClick={() => setExpanded(!expanded)}
      >
        Project archive <span>5 more</span>
      </button>
      <div id="older-projects" hidden={!expanded}>
        {work.map(([year, name, desc, url]) => (
          <a href={url} key={name}>
            <small>{year}</small>
            <b>{name}</b>
            <span>{desc} ↗</span>
          </a>
        ))}
        <div className={styles.cv}>
          <div>
            <h3>My CV in LaTeX</h3>
            <p>See how I typeset my CV, from LaTeX to PDF.</p>
            <a className="text-link" href="https://github.com/jhurl3y/CV">
              View on GitHub ↗
            </a>
          </div>
          <div className={styles.demo}>
            <div aria-hidden="true">
              <Image
                src="/static/assets/images/cv-heading.png"
                width={1060}
                height={289}
                alt=""
              />
              <pre style={{ clipPath: `inset(0 ${100 - amount}% 0 0)` }}>
                <code>
                  <b>{String.raw`\name`}</b>
                  {`{James Hurley}\n`}
                  <b>{String.raw`\headline`}</b>
                  {`{Senior Machine\n          Learning Engineer}`}
                </code>
              </pre>
              <i style={{ left: amount + "%" }} />
            </div>
            <div className={styles.range}>
              <button type="button" onClick={() => setAmount(0)}>
                PDF
              </button>
              <input
                aria-label="Show LaTeX source"
                aria-valuetext={amount + " percent source"}
                type="range"
                value={amount}
                onChange={(e) => setAmount(+e.target.value)}
              />
              <button type="button" onClick={() => setAmount(100)}>
                LaTeX
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
