import NorthEast from "@mui/icons-material/NorthEast";
import Image from "next/image";
import { experience } from "../../utils/constants";
import styles from "./experience.module.css";

export default function Experience() {
  return (
    <section
      className="section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className={`wrap ${styles.layout}`}>
        <div>
          <p className="kicker">Work &amp; education</p>
          <h2 id="experience-title">
            Experience<span>.</span>
          </h2>
          <a
            className="text-link"
            href="/cv.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View full CV <NorthEast />
          </a>
          <figure className={styles.memories}>
            <Image
              src="/static/assets/images/about.webp"
              width={499}
              height={597}
              alt="Holding a hurling trophy, travelling in the Andes, and celebrating graduation"
            />
            <figcaption>A few highlights</figcaption>
          </figure>
        </div>
        <ol className={styles.timeline}>
          {experience.map(({ date, title, location, tasks, skills }) => (
            <li key={date}>
              <p className={styles.date}>
                {date} · {location}
              </p>
              <h3>{title}</h3>
              <p>{tasks}</p>
              {skills && <small>{skills.replaceAll(" | ", "  ·  ")}</small>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
