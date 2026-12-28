import { useEffect, useRef, useState } from "react";
import Archive from "./Archive";
import { Mats, Calendar, Chassis } from "./Previews";
import Image from "next/image";
import styles from "./projects.module.css";

const blog = "https://blog.jameshurley.ie";
const projects = [
  {
    id: "jitsu",
    name: "Jitsu Notes",
    kind: "iPhone · Web",
    description:
      "A training journal I built for jiu-jitsu. Talk through a roll after class and turn the recording into techniques, questions and something to try next time.",
    href: "https://www.jitsunotes.com/",
    link: "Visit Jitsu Notes",
  },
  {
    id: "rover",
    name: "Find My Way",
    kind: "Open source · Galway",
    description:
      "My final-year engineering project. I built an Android app and a Raspberry Pi rover to test a GPS navigation idea for wheelchair users.",
    href: "https://github.com/jhurl3y/FindMyWay",
    link: "Android source",
    second: "https://github.com/jhurl3y/wheelchair-nav",
    post: "rover",
  },
  {
    id: "fitness",
    name: "Fitness Timetables",
    kind: "San Francisco · Web",
    description:
      "I wanted to see jiu-jitsu, run club and HIIT classes in one place. I used an AI model to read the different schedules and turn them into a single week.",
    href: "https://github.com/jhurl3y/fitness-timetables",
    link: "Source code",
    post: "training",
  },
];

function Laptop({ id, inside }: { id: string; inside: boolean }) {
  return (
    <div className={styles.laptop} aria-hidden="true">
      <div className={styles.screen}>
        <div className={styles.display} key={id}>
          {id === "jitsu" ? (
            <div className={styles.jitsu}>
              <Mats />
              <div className={styles.appbar}>
                <b>◩　Jitsu Notes</b>
                <span>Training log　 /　 Session</span>
              </div>
              <div className={styles.note}>
                <div>
                  <small>GI　 /　 SAMPLE SESSION</small>
                  <strong>Half guard</strong>
                </div>
                <div className={styles.voice}>
                  <span>▶</span>
                  {Array.from({ length: 44 }, (_, i) => (
                    <i
                      key={i}
                      style={{
                        height: 15 + Math.abs(Math.sin(i * 3.67)) * 69 + "%",
                      }}
                    />
                  ))}
                  <b>0:18</b>
                </div>
                <p>
                  <b>Technique</b>Frame at the shoulder before the crossface.
                </p>
                <p>
                  <b>Next class</b>Ask about recovering the knee shield.
                </p>
              </div>
            </div>
          ) : id === "fitness" ? (
            <Calendar />
          ) : inside ? (
            <Chassis />
          ) : (
            <div className={styles.robot}>
              <Image
                src="/static/assets/images/prototype.jpg"
                width={540}
                height={720}
                alt=""
              />
              <Image
                src="/static/assets/images/find-my-way.jpg"
                width={405}
                height={720}
                alt=""
              />
            </div>
          )}
        </div>
      </div>
      <div className={styles.base} />
    </div>
  );
}

export default function Projects() {
  const [inside, setInside] = useState(false);
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const entries = Array.from(list.current!.querySelectorAll("article"));
    const update = () => {
      const y = window.innerHeight * 0.55;
      const i = entries.findIndex(
        (entry) => entry.getBoundingClientRect().bottom >= y
      );
      setActive(i < 0 ? entries.length - 1 : i);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className={"section tint " + styles.section}
    >
      <div className="wrap">
        <p className="kicker">Selected projects</p>
        <h2 id="projects-title">
          Things I’ve built<span>.</span>
        </h2>
        <div className={styles.grid} ref={list}>
          <div className={styles.stage}>
            <Laptop inside={inside} id={projects[active].id} />
          </div>
          <div>
            {projects.map(
              (
                { id, name, kind, description, href, link, post, second },
                i
              ) => (
                <article key={id} id={id}>
                  <div className={styles.mobile}>
                    <Laptop inside={inside} id={id} />
                  </div>
                  <small>
                    0{i + 1}　/　{kind}
                  </small>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className={styles.links}>
                    {id === "rover" && (
                      <button
                        type="button"
                        className="text-link"
                        aria-pressed={inside}
                        onClick={() => setInside(!inside)}
                      >
                        {inside ? "Show photos" : "See inside"}
                      </button>
                    )}
                    <a className="text-link" href={href}>
                      {link} ↗
                    </a>
                    {post && (
                      <a className="text-link" href={blog + "/posts/" + post}>
                        Build notes ↗
                      </a>
                    )}
                    {second && (
                      <a className="text-link" href={second}>
                        Rover source ↗
                      </a>
                    )}
                  </div>
                </article>
              )
            )}
          </div>
        </div>
        <Archive />
      </div>
    </section>
  );
}
