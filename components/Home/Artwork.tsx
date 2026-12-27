import styles from "./home.module.css";

export function Flight() {
  return (
    <svg
      className={styles.flight}
      viewBox="0 0 235 116"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M4 108C32 107 92 70 87 49C81 24 48 52 73 70C94 86 141 75 182 30"
        strokeWidth="1.7"
        strokeDasharray="5 6"
      />
      <g strokeWidth="2.4" transform="rotate(10 201 29)">
        <path d="M168 24L227 0L210 49L190 31L168 24Z" fill="var(--paper)" />
        <path d="M190 31L227 0L196 36L187 49Z" fill="var(--orange)" />
        <path d="M187 49L201 41" />
      </g>
    </svg>
  );
}

export function Stamp() {
  return (
    <svg viewBox="0 0 140 140" aria-hidden="true" className={styles.stamp}>
      <defs>
        <path id="stamp-top" d="M 20 70 a 50 50 0 1 1 100 0" />
        <path id="stamp-bottom" d="M 10 70 a 60 60 0 0 0 120 0" />
        <filter id="stamp-ink">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".7"
            numOctaves="3"
            result="noise"
          />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 5 0 0 0 -1.55"
            result="grain"
          />
          <feComposite operator="in" in="SourceGraphic" in2="grain" />
        </filter>
      </defs>
      <circle cx="70" cy="70" r="68" fill="#fffbef" />
      <g filter="url(#stamp-ink)" fill="currentColor">
        <g fill="none" stroke="currentColor">
          <circle cx="70" cy="70" r="65" strokeWidth="3" />
          <circle cx="70" cy="70" r="45" strokeWidth="1.8" />
          <circle cx="70" cy="70" r="41" strokeWidth="1" />
        </g>
        <g textAnchor="middle" fontSize="13" fontWeight="800" letterSpacing="2">
          <text>
            <textPath href="#stamp-top" startOffset="50%">
              GALWAY
            </textPath>
          </text>
          <text>
            <textPath href="#stamp-bottom" startOffset="50%">
              SAN FRANCISCO
            </textPath>
          </text>
        </g>
        <path d="m15 59 2 5 5 .3-4 3.4 1 5-4-3-4 3 1-5-4-3.4 5-.3Zm110 0 2 5 5 .3-4 3.4 1 5-4-3-4 3 1-5-4-3.4 5-.3Z" />
        <path
          transform="rotate(28 70 70)"
          d="M66 60V47Q67 37 70 37T74 47V60L100 77V83L74 74L73 91L82 98V102L70 99L58 102V98L67 91L66 74L40 83V77Z"
        />
      </g>
    </svg>
  );
}

export function Contours() {
  return (
    <svg
      viewBox="0 0 500 510"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={styles.contours}
    >
      {Array.from({ length: 28 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 10} ${-i * 8})`}
          d="M-50 -40C133 17 51 115 131 149S288 129 267 249S351 303 365 400S468 503 552 433"
        />
      ))}
    </svg>
  );
}
