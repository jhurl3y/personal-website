import { useEffect, useRef, useState } from "react";
import ZoomOutMap from "@mui/icons-material/ZoomOutMap";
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

const destinations: Record<string, string> = {
  streets: "life-lately",
  trek: "salkantay",
  valley: "yosemite",
  first: "cape-town",
  one: "lima",
  three: "bolivia",
  four: "cape-town",
  five: "cape-town",
  seven: "bolivia",
};
const format = (n: number) => String(n).padStart(2, "0");

function Photographs() {
  const [slides, setSlides] = useState<typeof HERO_IMAGES | null>(null);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const viewer = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const photos = slides ?? [HERO_IMAGES[0]];
  const current = photos[index] ?? HERO_IMAGES[0];
  const album = destinations[current.id];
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
          <button
            type="button"
            className={styles.photo}
            onClick={() => {
              setExpanded(true);
              viewer.current?.showModal();
            }}
            aria-label={"Enlarge " + current.location}
          >
            <ZoomOutMap className={styles.zoom} />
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
          </button>
          <figcaption aria-live="polite" aria-atomic="true">
            <LocationOnOutlined /> {current.location}
          </figcaption>
        </figure>
        <Stamp />
      </div>
      <dialog
        ref={viewer}
        onClose={() => setExpanded(false)}
        aria-label="Full-screen photographs"
        className={styles.viewer}
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close();
        }}
        onTouchStart={(e) => {
          start.current = e.touches.length === 1 ? e.touches[0].clientX : null;
        }}
        onTouchEnd={(e) => {
          const x = start.current;
          start.current = null;
          if (x !== null && Math.abs(e.changedTouches[0].clientX - x) > 60)
            step(e.changedTouches[0].clientX < x ? 1 : -1);
        }}
      >
        {expanded && (
          <>
            <button
              className={styles.close}
              aria-label="Close photographs"
              onClick={() => viewer.current?.close()}
            >
              ×
            </button>
            <button
              className={styles.previous}
              aria-label="Previous full-screen photo"
              onClick={() => step(-1)}
            >
              ←
            </button>
            <div
              className={styles.large}
              style={{ backgroundImage: 'url("' + current.desktopSrc + '")' }}
              role="img"
              aria-label={current.alt}
            />
            <button
              className={styles.next}
              aria-label="Next full-screen photo"
              onClick={() => step(1)}
            >
              →
            </button>
            <div className={styles.caption} aria-live="polite">
              <span>{current.location}</span>
              <a
                href={
                  album
                    ? "https://blog.jameshurley.ie/photos/" + album
                    : current.id === "six"
                      ? "/travel#usa"
                      : "/travel#per"
                }
              >
                {album ? "Open album" : "Explore the globe"} ↗
              </a>
            </div>
          </>
        )}
      </dialog>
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
