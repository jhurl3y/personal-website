import NorthEast from "@mui/icons-material/NorthEast";
import Journey from "./Journey";
import styles from "./about.module.css";

const interests = [
  { title: "Hurling" },
  { title: "Jiu-jitsu" },
  { title: "Tech" },
  { title: "Travel photos", href: "https://blog.jameshurley.ie/photos" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <h2 className={styles.hidden} id="about-title">
        From Galway to San Francisco
      </h2>
      <Journey />
      <section
        id="interests"
        aria-labelledby="interests-title"
        tabIndex={-1}
        className={`section wrap ${styles.interests}`}
      >
        <h2 id="interests-title">
          Outside work<span>.</span>
        </h2>
        <p className={styles.intro}>
          I play hurling, train in jiu-jitsu and go running to keep fit. I’m
          also into tech and love to travel.
        </p>
        <ul>
          {interests.map(({ title, href }) => (
            <li key={title}>
              {href ? (
                <a href={href} target="_blank" rel="noreferrer">
                  <div aria-hidden="true" className={styles.object} />
                  <span>
                    {title} <NorthEast fontSize="small" />
                  </span>
                </a>
              ) : (
                <>
                  <div aria-hidden="true" className={styles.object} />
                  {title}
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
