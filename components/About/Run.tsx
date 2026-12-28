import { useState } from "react";
import styles from "./about.module.css";

// Illustrative splits (seconds per km, metres above sea level).
const splits = [
  [311, 7],
  [298, 4],
  [322, 20],
  [306, 12],
  [294, 5],
];
const route =
  "M558 238 L531 211 L504 184 Q485 179 473 193 L451 169 L429 175 L422 153 L385 156 L358 142 L333 152 L282 151 L278 138 L242 147 L183 126 L151 121 L103 92";

export default function Run() {
  const [km, setKm] = useState(5);
  const [pace, height] = splits[km - 1];
  const time = Math.floor(pace / 60) + ":" + String(pace % 60).padStart(2, "0");
  return (
    <section
      id="running"
      className={styles.run}
      aria-label="Interactive running example"
    >
      <div>
        <p className="kicker">Running · San Francisco</p>
        <h3>
          Along the bay<span>.</span>
        </h3>
        <p>
          I built a little API to pull the splits off my Garmin. Here’s a sample
          5K along the waterfront.
        </p>
        <a href="https://github.com/jhurl3y/garmin-api" className="text-link">
          Garmin API ↗
        </a>
      </div>
      <div className={styles.chart}>
        <svg viewBox="0 0 640 316" aria-hidden="true">
          <defs>
            <pattern
              id="grid"
              width="18"
              height="38"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-10)"
            >
              <rect width="15" height="35" rx="1" fill="#355b54" />
            </pattern>
            <pattern
              id="waves"
              width="26"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 5q6 -4 13 0t13 0"
                fill="none"
                stroke="#528a90"
                opacity=".24"
              />
            </pattern>
          </defs>
          <rect width="640" height="316" fill="url(#waves)" />
          <path
            fill="url(#grid)"
            stroke="#82aa91"
            strokeWidth="2"
            d="M-5 75L68 95 86 69 102 74 108 86 188 118 249 140 275 130 282 113 291 115 289 147 332 145 351 132 389 148 418 146 423 132 430 131 437 163 454 160 471 181 479 166 486 158 477 145 489 138 502 161 521 176 535 169 544 182 531 195 563 221 580 212 589 223 577 236 638 294 650 320 -10 320Z"
          />
          <path
            fill="#527557"
            d="M0 89L158 132 222 162 150 264 90 251 12 293H0Z M360 203l41 -7 6 46 -40 8Z"
          />
          <g fill="none" stroke="#bacdad" opacity=".52" strokeWidth="3">
            <path d="M0 111L116 147 251 180 445 147 M98 324L306 237 515 201 M330 320L541 285 607 218 M196 318L174 231 204 169 M448 319L420 152 M10 108L69 89 86 78 47 -5" />
          </g>
          <path d="M46 0L86 78" stroke="#f5916c" strokeWidth="5" />
          <g fill="#e1efe4" fontSize="16" letterSpacing="2">
            <text x="50" y="215">
              PRESIDIO
            </text>
            <text x="310" y="192">
              MARINA
            </text>
            <text x="280" y="67" fontStyle="italic" opacity=".72">
              San Francisco Bay
            </text>
            <text x="153" y="94">
              Crissy Field
            </text>
            <text x="435" y="276">
              Embarcadero
            </text>
          </g>
          <path d={route} fill="none" stroke="#152f30" strokeWidth="11" />
          <path
            d={route}
            fill="none"
            stroke="#fcf5dd"
            strokeDasharray="3 5"
            strokeWidth="3"
          />
          <path
            className={styles.route}
            d={route}
            pathLength="5"
            strokeDasharray="5"
            strokeDashoffset={5 - km}
            fill="none"
            stroke="#ff8151"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle r="6" cx="558" cy="238" fill="#fff5da" />
          <circle
            r="9"
            fill="#ff7541"
            stroke="#fff5da"
            strokeWidth="3"
            style={{
              offsetPath: 'path("' + route + '")',
              offsetDistance: km * 20 + "%",
            }}
          />
        </svg>
        <div className={styles.stats}>
          <div>
            <small>Split {km} / 5</small>
            <strong>
              {time} <em>/ km</em>
            </strong>
          </div>
          <svg viewBox="0 0 150 48" aria-hidden="true">
            {splits.map(([, h], i) => (
              <rect
                key={i}
                x={i * 30}
                y={44 - h * 2}
                width="25"
                height={h * 2}
                fill={km === i + 1 ? "#ff8553" : "#618987"}
                rx="3"
              />
            ))}
          </svg>
          <div>
            <small>Elevation</small>
            <strong>{height} m</strong>
          </div>
        </div>
        <input
          type="range"
          min="1"
          max="5"
          value={km}
          aria-label="Kilometre split"
          aria-valuetext={`Kilometre ${km}, ${time} per kilometre, elevation ${height} metres`}
          onChange={(e) => setKm(+e.target.value)}
        />
      </div>
    </section>
  );
}
