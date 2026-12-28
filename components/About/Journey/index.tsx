import { useEffect, useRef, useState } from "react";
import ArrowDownward from "@mui/icons-material/ArrowDownward";
import { clamp, distance, timeline } from "./flight";
import { localTime } from "./clock";
import { draw } from "./sky";
import styles from "./journey.module.css";

export default function Journey() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    function refresh() {
      setNow(new Date());
    }
    refresh();
    const timer = setInterval(refresh, 15000);
    return () => clearInterval(timer);
  }, []);
  const ireland = now && localTime("Europe/Dublin", now);
  const california = now && localTime("America/Los_Angeles", now);
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = track.current!;
    const stage = frame.current!;
    const canvas = sky.current!;
    const number = counter.current!;
    const media = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-height: 460px)"
    );
    const formatter = new Intl.NumberFormat("en-IE");
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    let font = "sans-serif";
    let previous = -1;
    let width = 0;
    let height = 0;
    let stickyTop = 0;
    let range = 0;
    let lastDistance = -1;

    function update() {
      if (!media.matches) return;
      const progress = clamp(
        (stickyTop - container.getBoundingClientRect().top) / range
      );
      if (progress === previous) return;
      previous = progress;
      const scene = timeline(progress);
      for (const [key, value] of Object.entries(scene)) {
        if (key === "flight") continue;
        stage.style.setProperty("--" + key, String(value));
      }
      stage.style.setProperty("--progress", String(progress));
      const travelled = Math.round(distance * scene.flight);
      if (travelled !== lastDistance) {
        number.textContent = formatter.format(travelled);
        lastDistance = travelled;
      }
      draw(ctx, width, height, progress, scene, font);
    }

    function measure() {
      container.toggleAttribute("data-motion", media.matches);
      if (!media.matches) {
        previous = -1;
        return;
      }
      font = getComputedStyle(canvas).fontFamily;
      stickyTop = parseFloat(getComputedStyle(stage).top);
      const nextWidth = stage.clientWidth;
      const nextHeight = stage.clientHeight;
      if (nextWidth !== width || nextHeight !== height) previous = -1;
      width = nextWidth;
      height = nextHeight;
      range = Math.max(1, container.offsetHeight - height);
      // Limit the backing store on high-density phones and wide displays.
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        2,
        Math.sqrt(3200000 / (width * height))
      );
      // Mobile browser controls can trigger a resize without changing the stage.
      // Assigning even the same dimensions clears the canvas.
      const pixelsX = Math.round(width * ratio);
      const pixelsY = Math.round(height * ratio);
      if (canvas.width !== pixelsX || canvas.height !== pixelsY) {
        canvas.width = pixelsX;
        canvas.height = pixelsY;
        previous = -1;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      update();
    }

    measure();
    // Activating the sticky flight changes the position of every later anchor.
    const target = document.getElementById(location.hash.slice(1));
    if (
      media.matches &&
      target &&
      container.compareDocumentPosition(target) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ) {
      target.scrollIntoView({ block: "start", behavior: "instant" });
      update();
    }
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      media.removeEventListener("change", measure);
    };
  }, []);

  return (
    <div className={styles.track} ref={track}>
      <div className={styles.stage} ref={frame}>
        <div className={styles.galway} data-light={ireland?.light}>
          <div className={styles.landscape} />
          <div className={styles.copy}>
            <p className="kicker">
              Ireland{" "}
              {ireland && (
                <time dateTime={ireland.time}>· {ireland.time} local</time>
              )}
            </p>
            <h3>
              Galway<span>.</span>
            </h3>
            <p>
              I grew up on Ireland’s west coast and got my start building
              software in Galway and Dublin.
            </p>
          </div>
        </div>
        <div className={styles.bay} data-light={california?.light}>
          <div className={styles.landscape} />
          <div className={styles.copy}>
            <p className="kicker">
              California{" "}
              {california && (
                <time dateTime={california.time}>
                  · {california.time} local
                </time>
              )}
            </p>
            <h3>
              San Francisco<span>.</span>
            </h3>
            <p>
              Now I live in San Francisco, where I work on machine learning at
              SurveyMonkey and build tools for AI agents.
            </p>
          </div>
        </div>
        <canvas aria-hidden="true" ref={sky} className={styles.sky} />
        <div className={styles.miles} aria-hidden="true">
          <span ref={counter}>0</span> km
          <small>Galway to San Francisco</small>
        </div>
        <div className={styles.controls}>
          <div className={styles.route} aria-hidden="true">
            Galway
            <i />
            San Francisco
          </div>
          <a
            href="#interests"
            aria-label="Skip the flight and go to my interests"
          >
            <ArrowDownward fontSize="small" />
          </a>
        </div>
      </div>
    </div>
  );
}
