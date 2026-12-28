import { useId, useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./projects.module.css";

function Match() {
  return (
    <Image
      src="/static/assets/mats.webp"
      width={800}
      height={450}
      unoptimized
      loading="eager"
      alt="Two jiu-jitsu competitors grappling on the mat"
    />
  );
}

// Load the four-second preview only when the laptop reaches the viewport.
export function Mats() {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={styles.mats}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) setPlaying(false);
      }}
      data-playing={playing}
    >
      {playing && <Match />}
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const week = [
  [0, 0, "Run"],
  [0, 2, "BJJ"],
  [1, 1, "HIIT"],
  [2, 0, "Run"],
  [2, 2, "BJJ"],
  [3, 1, "HIIT"],
  [4, 0, "BJJ"],
  [4, 2, "Run"],
  [5, 1, "BJJ"],
  [6, 0, "Run"],
] as const;
export function Calendar() {
  return (
    <div className={styles.calendar}>
      <div className={styles.appbar}>
        <b>San Francisco</b>
        <span>Sample week</span>
      </div>
      <div className={styles.week}>
        {days.map((day, i) => (
          <b key={day} style={{ gridColumn: i + 2 }}>
            {day}
          </b>
        ))}
        {["7 am", "12 pm", "6 pm"].map((t, i) => (
          <span key={t} style={{ gridColumn: 1, gridRow: i + 2 }}>
            {t}
          </span>
        ))}
        {week.map(([day, slot, name], i) => (
          <span
            key={i}
            data-class={name}
            style={{
              gridColumn: day + 2,
              gridRow: slot + 2,
              animationDelay: i * 65 + "ms",
            }}
          >
            {name}
          </span>
        ))}
      </div>
      <div className={styles.legend}>
        <b>Marina Run Club</b>
        <b>Rômulo Melo BJJ</b>
        <b>HIIT</b>
      </div>
    </div>
  );
}

export function Chassis() {
  const id = useId();
  return (
    <svg
      className={styles.chassis}
      viewBox="0 0 500 300"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r=".75" fill="#709b97" />
        </pattern>
      </defs>
      <rect width="500" height="300" fill={`url(#${id})`} opacity=".55" />
      <g stroke="#9abdb7" strokeDasharray="3 5">
        <path d="M75 186V67M243 265V136M364 215V86M197 138V19" />
      </g>
      <g stroke="#c7dedc" strokeWidth="1.5">
        {[0, 1].map((n) => (
          <g key={n} transform={`translate(${n * 192} ${n * 76})`}>
            <ellipse cx="92" cy="179" rx="22" ry="31" fill="#122629" />
            <ellipse cx="86" cy="181" rx="22" ry="31" fill="#253637" />
            <ellipse cx="86" cy="181" rx="10" ry="15" fill="#e69b57" />
          </g>
        ))}
        <path d="M75 186l122 -48 167 77v12l-121 50L75 198Z" fill="#688887" />
        <path d="M75 186l122 -48 167 77-121 50Z" fill="#acc0b6" />
        <g transform="translate(0 -52)">
          <g className={styles.part}>
            <path d="M117 182l53 -22 43 20v17l-52 22-44-19Z" fill="#c0853a" />
            <path d="M117 182l53 -22 43 20-52 22Z" fill="#f3b550" />
            <path
              d="M187 186q53 9 44 31t-20 -17q-7 -31 65 -9"
              stroke="#dc6236"
              strokeWidth="4"
            />
            <path
              d="M192 181q34 -40 63 -7t14 29"
              stroke="#183333"
              strokeWidth="4"
            />
            <path d="M224 212l50 -21 44 19v13l-50 22-44-19Z" fill="#395967" />
            <path d="M224 212l50 -21 44 19-50 22Z" fill="#61809b" />
            <path d="M268 210l23 -10 17 8-24 10Z" fill="#12282a" />
          </g>
        </g>
        <g transform="translate(0 -116)">
          <g className={styles.part}>
            <path
              d="M112 176l101 -43 113 54v6l-100 42-114 -53Z"
              fill="#1c7766"
            />
            <path d="M112 176l101 -43 113 54-100 42Z" fill="#3ba381" />
            <path d="M181 180l38 -16 39 18-38 17Z" fill="#132f31" />
            <path d="M241 203l39 -17 22 10v-20l-22 -10-39 16Z" fill="#95aeb0" />
            <path d="M241 182l22 10 39 -16M263 192v19" />
            <path
              d="M151 191l58 27"
              stroke="#ffc359"
              strokeWidth="7"
              strokeDasharray="2 4"
            />
          </g>
        </g>
      </g>
      <g stroke="#ffc187">
        <path d="M268 62h94M308 153h54M332 236h30" />
      </g>
      <g fill="#ffead5" fontSize="16">
        <text x="370" y="67">
          Raspberry Pi
        </text>
        <text x="370" y="158">
          Motor control
        </text>
        <text x="370" y="241">
          Chassis
        </text>
      </g>
    </svg>
  );
}
