import type { Place } from "./places";
import styles from "./travel.module.css";

export default function Postmark({ place }: { place: Place }) {
  const rail = place.regional;
  const colour = (
    {
      AUS: "#a44927",
      VNM: "#147366",
      THA: "#424d8c",
      ESP: "#c64b37",
      IRL: "#236251",
    } as Record<string, string>
  )[place.code];
  return (
    <svg
      viewBox="0 0 480 310"
      className={styles.mark}
      style={{ color: colour }}
      aria-hidden="true"
    >
      <rect width="480" height="310" fill="#f3e7c8" />
      <rect
        x="14"
        y="14"
        width="452"
        height="282"
        fill="none"
        stroke="currentColor"
        strokeDasharray="2 7"
        strokeWidth="3"
      />
      <circle r="71" cx="360" cy="111" fill="#ff9853" />
      <path
        d="M25 214L53 180 72 187 122 153 189 187 234 155 284 194 365 130 455 194V282H25Z"
        fill="currentColor"
        opacity=".3"
      />
      <path
        d="M25 236Q161 157 278 215L383 176 455 219V282H25Z"
        fill="currentColor"
      />
      {rail ? (
        <g fill="#f3e7c8">
          <path d="M45 230h235l-24-19h-211Z" />
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <rect
              key={n}
              x={59 + n * 32}
              y={216}
              width="21"
              height="9"
              fill="currentColor"
            />
          ))}
        </g>
      ) : (
        <path
          d="M65 226q60 -80 150 -56t142 -61"
          stroke="#fff9db"
          strokeWidth="3"
          strokeDasharray="5 6"
          fill="none"
        />
      )}
      {Array.from({ length: 5 }, (_, i) => (
        <path
          key={i}
          d={`M254 ${231 + 9 * i}q24 -9 48 0t48 0t48 0t48 0`}
          stroke="#fff3cd"
          opacity=".7"
          fill="none"
        />
      ))}
      <g fill="currentColor">
        <text x="44" y="68" letterSpacing="4" fontSize="14" fontWeight="bold">
          JH　 /　 {rail ? "RAIL" : "AIR MAIL"}
        </text>
        <text
          x="42"
          y="132"
          fontFamily="var(--serif)"
          fontWeight="bold"
          fontSize="54"
        >
          {rail ? "Europe" : place.name}
        </text>
      </g>
      <text fill="#fff3cd" x="46" y="265" fontSize="15" letterSpacing="4">
        {rail ? "2016" : place.code}
      </text>
    </svg>
  );
}
