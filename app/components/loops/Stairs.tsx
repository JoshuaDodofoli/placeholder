import styles from "./Loop.module.css";

const steps = Array.from({ length: 11 }, (_, idx) => idx - 4);

// The stairs slide up and left by exactly one step per bounce, so the ball stays put.
const Stairs = () => (
  <>
    <rect width="400" height="500" fill="var(--crimson)" />
    <g className={styles.stairs}>
      {steps.map((step) => (
        <g key={step} transform={`translate(${120 + step * 100} ${262 + step * 80})`}>
          <rect width="101" height="1000" fill="var(--plum)" />
          <rect width="101" height="14" fill="var(--blush)" />
        </g>
      ))}
    </g>
    <g transform="translate(170 262)">
      <g className={styles.hop}>
        <g className={styles.squash}>
          <circle cy="-40" r="40" fill="var(--blush)" />
          <circle cx="4" cy="-48" r="11" fill="#fff" />
          <circle cx="27" cy="-44" r="9" fill="#fff" />
          <circle cx="7" cy="-44" r="5" fill="var(--ink)" />
          <circle cx="29" cy="-40" r="4.5" fill="var(--ink)" />
        </g>
      </g>
    </g>
  </>
);

export default Stairs;
