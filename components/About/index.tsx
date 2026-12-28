import Image from "next/image";
import Journey from "./Journey";
import Run from "./Run";
import styles from "./about.module.css";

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
        className={styles.interests}
      >
        <div className="section wrap">
          <h2 id="interests-title">
            Outside work<span>.</span>
          </h2>
          <p className={styles.intro}>
            I play hurling, train in <a href="#jitsu">jiu-jitsu</a> and go{" "}
            <a href="#running">running</a> to keep fit. I’m also into{" "}
            <a href="#projects">tech</a> and love to{" "}
            <a href="/travel">travel</a>.
          </p>
          <Run />
        </div>
        <a className={styles.postcard} href="/travel#per">
          <Image
            src="https://d3sh7ah1ts7yf7.cloudfront.net/blog/salkantay/26.jpeg"
            alt="The glacier above Humantay Lake, Peru"
            fill
            sizes="100vw"
          />
          <div className="wrap">
            <p>Peru　 /　 April 2024</p>
            <h3>Humantay Lake.</h3>
            <span>Explore my travels　↗</span>
          </div>
        </a>
      </section>
    </section>
  );
}
