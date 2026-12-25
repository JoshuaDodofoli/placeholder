import classNames from "classnames";
import styles from "./Loop.module.css";

// Two bones and a shoe. The far leg runs half a cycle behind the near one.
const Leg = ({ far = false }: { far?: boolean }) => {
  const bone = { y2: 78, stroke: far ? "var(--blush)" : "#fff", strokeWidth: 24, strokeLinecap: "round" } as const;
  const part = (name: string) => classNames(styles[name], far && styles.far);

  return (
    <g className={part("thigh")}>
      <line {...bone} />
      <g transform="translate(0 78)">
        <g className={part("shin")}>
          <line {...bone} />
          <g transform="translate(0 78)">
            <path d="M-16 -12H10Q44 -10 46 14H-16Z" fill="var(--ink)" className={part("foot")} />
          </g>
        </g>
      </g>
    </g>
  );
};

const Frame = ({ size, width }: { size: number; width: number }) => (
  <>
    <rect width={size} height={size} strokeWidth={width} />
    <path d={`M0 0L${size} ${size}M${size} 0L0 ${size}`} strokeWidth={width} />
  </>
);

// An empty picture frame that got up and left, passing the ones that stayed on the wall.
const Stroll = () => (
  <>
    <rect width="400" height="500" fill="var(--cobalt)" />
    <g className={styles.wall} fill="none" stroke="#fff" opacity="0.35">
      {[0, 1, 2, 3].map((idx) => (
        <g key={idx} transform={`translate(${30 + idx * 220} ${idx % 2 ? 84 : 56})`}><Frame size={idx % 2 ? 84 : 120} width={3} /></g>
      ))}
    </g>
    <rect y="436" width="400" height="64" fill="var(--crimson)" />
    <g className={styles.ground} fill="var(--blush)">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => <rect key={idx} x={idx * 130 + 20} y={idx % 2 ? 474 : 456} width={idx % 2 ? 34 : 60} height="6" />)}
    </g>
    <g transform="translate(200 268)">
      <g className={styles.bob}>
        <g transform="translate(12 0)"><Leg far /></g>
        <g transform="translate(-12 0)"><Leg /></g>
        <g className={styles.sway}>
          <g transform="translate(-92 -170)" fill="#fff" stroke="var(--ink)" strokeLinejoin="round"><Frame size={184} width={9} /></g>
        </g>
      </g>
    </g>
  </>
);

export default Stroll;
