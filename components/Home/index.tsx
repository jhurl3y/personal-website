import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import NorthEast from "@mui/icons-material/NorthEast";
import ArrowDownward from "@mui/icons-material/ArrowDownward";
import ArrowBack from "@mui/icons-material/ArrowBack";
import ArrowForward from "@mui/icons-material/ArrowForward";
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import { HERO_IMAGES, NUMBER_OF_IMAGES } from "../../utils/constants";
import { getHeroSlides } from "../../utils/helpers";
import Socials from "../Socials";
import { Contours, Flight, Stamp } from "./Artwork";
import styles from "./home.module.css";

const format = (n: number) => String(n).padStart(2, "0");

function Photographs() {
  const [slides, setSlides] = useState<typeof HERO_IMAGES | null>(null);
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const photos = slides ?? [HERO_IMAGES[0]];
  const current = photos[index] ?? HERO_IMAGES[0];
  const total = slides?.length ?? NUMBER_OF_IMAGES + 1;

  useEffect(() => {
    // Randomise only after hydration. The cover photo stays in place.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSlides(getHeroSlides());
  }, []);

  const step = (direction: number) =>
    setIndex((i) => (i + direction + total) % total);

  return (
    <div
      className={styles.gallery}
      role="region"
      aria-label="Travel photographs"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <Flight />
      <div className={styles.stack}>
        <figure
          className={styles.print}
          onTouchStart={(e) => {
            start.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (start.current === null) return;
            const delta = e.changedTouches[0].clientX - start.current;
            if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
            start.current = null;
          }}
        >
          <div className={styles.photo}>
            {photos.map((slide, i) => {
              const distance = Math.abs(index - i);
              if (distance > 1 && distance !== total - 1) return null;
              return (
                <Image
                  key={slide.id}
                  src={slide.desktopSrc}
                  alt={slide.alt}
                  fill
                  preload={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                  sizes="(max-width: 760px) 90vw, (max-width: 1400px) 45vw, 600px"
                  draggable={false}
                  hidden={i !== index}
                  style={{ objectPosition: slide.focus }}
                />
              );
            })}
          </div>
          <figcaption aria-live="polite" aria-atomic="true">
            <LocationOnOutlined /> {current.location}
          </figcaption>
        </figure>
        <Stamp />
      </div>
      <div className={styles.controls}>
        <button
          className="icon-btn"
          onClick={() => step(-1)}
          aria-label="Previous photo"
        >
          <ArrowBack />
        </button>
        <span>{format(index + 1)}</span>
        <div className={styles.progress}>
          {photos.map((slide, i) => (
            <button
              key={slide.id}
              aria-label={`Show photo ${i + 1}, ${slide.location}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <span>{format(total)}</span>
        <button
          className="icon-btn"
          onClick={() => step(1)}
          aria-label="Next photo"
        >
          <ArrowForward />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="name">
      <Contours />
      <div className={`wrap ${styles.content}`}>
        <Flight />
        <div className={styles.copy}>
          <p className={styles.hello}>
            Hey, I’m
            <svg
              width="35"
              height="32"
              viewBox="0 0 35 32"
              fill="none"
              stroke="var(--orange)"
              strokeWidth="3.7"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 15 7 3M14 20 25 9M20 29 33 26" />
            </svg>
          </p>
          <h1 id="name">
            James Hurley<span>.</span>
          </h1>
          <p className={styles.intro}>
            A <strong>full-stack &amp; AI engineer</strong> from Galway,
            Ireland, now based in San&nbsp;Francisco.
          </p>
          <div className={styles.actions}>
            <a className="button" href="#contact">
              Get in touch <NorthEast />
            </a>
            <Socials />
          </div>
        </div>
        <Photographs />
        <a className={styles.explore} href="#about">
          <ArrowDownward /> Scroll to explore
        </a>
      </div>
    </section>
  );
}
