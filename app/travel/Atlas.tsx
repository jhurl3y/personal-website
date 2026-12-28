"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ThemeToggle from "../../components/ThemeToggle";
import { paint } from "./globe";
import Postmark from "./Postmark";
import {
  places,
  memories,
  memoryKey,
  fromHash,
  timelineIndex,
  type Place,
} from "./places";
import styles from "./travel.module.css";

const blog = "https://blog.jameshurley.ie";
function select(place: Place) {
  window.location.hash = place.code.toLowerCase();
}

function Globe({ place }: { place: Place }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const view = useRef({ lat: place.lat * 0.55, lon: place.lon });
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let size = 0,
      frame = 0,
      progress = 1;
    let hit: ReturnType<typeof paint> | undefined;
    function render() {
      hit = paint(ctx!, size, view.current, place, progress);
    }
    const resize = () => {
      size = canvas.clientWidth;
      const pixels = Math.round(size * Math.min(devicePixelRatio, 2));
      if (!pixels) return;
      canvas.width = canvas.height = pixels;
      ctx.setTransform(pixels / size, 0, 0, pixels / size, 0, 0);
      render();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const start = view.current;
    const delta = ((((place.lon - start.lon) % 360) + 540) % 360) - 180;
    const now = performance.now(),
      reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function rotate(time: number) {
      progress = reduced ? 1 : Math.min(1, Math.max(0, (time - now) / 900));
      const f = progress * progress * (3 - 2 * progress);
      view.current = {
        lat: start.lat + (place.lat * 0.55 - start.lat) * f,
        lon: start.lon + delta * f,
      };
      render();
      if (progress < 1) frame = requestAnimationFrame(rotate);
    }
    // With throttled background tabs, always leave a complete route visible.
    if (reduced || document.hidden) rotate(now + 900);
    else if (delta || start.lat !== place.lat * 0.55)
      frame = requestAnimationFrame(rotate);
    let drag:
      | { x: number; y: number; lon: number; lat: number; moved: boolean }
      | undefined;
    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, ...view.current, moved: false };
    }
    function move(e: PointerEvent) {
      if (!drag || !e.isPrimary) return;
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) < 5 && !drag.moved) return;
      drag.moved = true;
      cancelAnimationFrame(frame);
      progress = 1;
      view.current = {
        lon: (drag.lon - (dx / size) * 170) % 360,
        lat: Math.min(80, Math.max(-80, drag.lat + (dy / size) * 150)),
      };
      frame = requestAnimationFrame(render);
    }
    function up(e: PointerEvent) {
      if (!drag || !e.isPrimary) return;
      if (!drag.moved && e.type === "pointerup") {
        const rect = canvas.getBoundingClientRect();
        const target = hit?.(
          e.clientX - rect.left - size / 2,
          e.clientY - rect.top - size / 2
        );
        if (target) select(target);
      }
      drag = undefined;
    }
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [place]);
  return <canvas aria-hidden="true" ref={ref} className={styles.globe} />;
}

export default function Atlas() {
  const [place, setPlace] = useState(places[0]);
  const viewer = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const update = () => setPlace(fromHash(location.hash));
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const index = places.findIndex((p) => p.code === place.code);
  const cursor = timelineIndex(place);
  const selected = memories[cursor];
  function scrub(value: number) {
    const target = memories[value];
    history.replaceState(history.state, "", "#" + memoryKey(target));
    setPlace(target.place);
  }
  return (
    <div className={styles.page}>
      <header className="wrap">
        <Link href="/" className="monogram" aria-label="James Hurley, home">
          JH<span>.</span>
        </Link>
        <Link href="/#interests">← Portfolio</Link>
        <a href={blog + "/photos"}>All albums ↗</a>
        <ThemeToggle />
      </header>
      <main className={"wrap " + styles.main}>
        <section className={styles.intro}>
          <p className="kicker">{places.length} countries · Photos & notes</p>
          <h1>
            My travels<span>.</span>
          </h1>
          <p>Spin the globe or drag through ten years of trips.</p>
        </section>
        <Globe place={place} />
        <div className={styles.years}>
          <div>
            <button aria-label="First memory" onClick={() => scrub(0)}>
              2016
            </button>
            <strong>
              {selected
                ? selected.title + " · " + selected.year
                : "Travel timeline"}
            </strong>
            <button
              aria-label="Latest memory"
              onClick={() => scrub(memories.length - 1)}
            >
              2026
            </button>
          </div>
          <input
            type="range"
            min={0}
            max={memories.length - 1}
            aria-label="Travel timeline"
            aria-valuetext={
              selected
                ? selected.title + " " + selected.year
                : "Choose a memory"
            }
            value={Math.max(0, cursor)}
            onChange={(e) => scrub(+e.target.value)}
          />
        </div>
        <section aria-label="Selected destination" className={styles.detail}>
          <div className={styles.heading}>
            <h2 aria-live="polite">{place.name}</h2>
            {[-1, 1].map((n) => (
              <button
                key={n}
                className="icon-btn"
                aria-label={n === 1 ? "Next country" : "Previous country"}
                onClick={() =>
                  select(places[(index + n + places.length) % places.length])
                }
              >
                {n === 1 ? "→" : "←"}
              </button>
            ))}
          </div>
          <figure key={place.caption}>
            {place.src ? (
              <button
                className={styles.zoom}
                aria-label={"Enlarge " + place.caption}
                onClick={() => viewer.current?.showModal()}
              >
                <Image
                  src={place.src}
                  width={760}
                  height={490}
                  sizes="(max-width:800px) 90vw, 35vw"
                  alt={place.alt ?? place.caption}
                  loading="eager"
                />
                <span>⤢</span>
              </button>
            ) : (
              <Postmark place={place} />
            )}
            <figcaption>{place.caption}</figcaption>
          </figure>
          <div className={styles.actions}>
            {place.story && (
              <a href={blog + "/posts/" + place.story} className="text-link">
                Read the story ↗
              </a>
            )}
            {place.albums.map(([name, slug]) => (
              <a href={blog + "/photos/" + slug} key={slug}>
                {name} photos ↗
              </a>
            ))}
          </div>
        </section>
        <nav aria-label="Countries">
          {places.map((p) => (
            <a
              key={p.code}
              href={"#" + p.code.toLowerCase()}
              aria-current={
                !place.regional && p.code === place.code
                  ? "location"
                  : undefined
              }
            >
              {p.name}
            </a>
          ))}
        </nav>
        <dialog
          ref={viewer}
          aria-label={place.caption}
          className={styles.lightbox}
          onClick={(e) => {
            if (e.target === viewer.current) viewer.current?.close();
          }}
        >
          <button
            aria-label="Close photograph"
            onClick={() => viewer.current?.close()}
          >
            ×
          </button>
          {place.src && (
            <Image
              src={place.src}
              fill
              sizes="100vw"
              alt={place.alt ?? place.caption}
            />
          )}
          <span>{place.caption}</span>
        </dialog>
      </main>
    </div>
  );
}
