import Image from "next/image";
import NorthEast from "@mui/icons-material/NorthEast";
import styles from "./about.module.css";

export default function About() {
  return (
    <section className="section tint" id="about" aria-labelledby="about-title">
      <div className={`wrap ${styles.about}`}>
        <div>
          <p className="kicker">About me</p>
          <h2 id="about-title">
            From Galway to San&nbsp;Francisco<span>.</span>
          </h2>
          <p className={styles.story}>
            I grew up in Galway on the west coast of Ireland. After a few years
            building software in Galway and Dublin, I moved to San Francisco,
            where I work on machine learning at SurveyMonkey.
          </p>
          <p className={styles.story}>
            Lately I’ve been building AI agents, the tools they use, and the
            systems that keep them running. Away from the keyboard, I’m into
            hurling, travelling, and a bit of craic over a pint.
          </p>
          <a
            className="text-link"
            href="https://blog.jameshurley.ie/photos"
            target="_blank"
            rel="noreferrer"
          >
            More photos from my travels <NorthEast />
          </a>
        </div>
        <Image
          className={styles.bay}
          src="/static/assets/images/bay.webp"
          width={1536}
          height={1024}
          sizes="(max-width:760px) 90vw, 48vw"
          alt="Sketch of the Golden Gate Bridge and San Francisco Bay"
        />
      </div>
    </section>
  );
}
