import classNames from "classnames";
import styles from "./Loop.module.css";

const eyes = Array.from({ length: 12 }, (_, idx) => ({ x: 74 + (idx % 3) * 126, y: 78 + Math.floor(idx / 3) * 115 }));
// The one that never looks where the others do.
const odd = 7;

const Stare = () => (
  <>
    <rect width="400" height="500" fill="var(--ink)" />
    {eyes.map(({ x, y }, idx) => (
      <g key={idx} transform={`translate(${x} ${y})`}>
        <g className={styles.blink} style={{ animationDelay: `${((idx * 5) % 12) * -0.41}s` }}>
          <ellipse rx="54" ry="45" fill={idx === odd ? "var(--blush)" : "#fff"} />
          <g className={classNames(styles.glance, idx === odd && styles.odd)} style={{ animationDelay: `${(idx % 3) * 0.04 - 1}s` }}>
            <circle r="24" fill={idx === odd ? "var(--crimson)" : "var(--ink)"} />
            <circle cx="8" cy="-8" r="7" fill="#fff" />
          </g>
        </g>
      </g>
    ))}
  </>
);

export default Stare;
