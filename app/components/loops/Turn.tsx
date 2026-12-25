import styles from "./Loop.module.css";

const tiles = Array.from({ length: 16 }, (_, idx) => ({ column: idx % 4, row: Math.floor(idx / 4) }));

// Quarter circles that turn one after another, so the pattern keeps changing its mind.
const Turn = () => (
  <>
    <rect width="400" height="400" fill="var(--ink)" />
    {tiles.map(({ column, row }) => {
      const even = (column + row) % 2 === 0;
      return (
        <g key={`${column}-${row}`} transform={`translate(${column * 100 + 50} ${row * 100 + 50}) rotate(${((column + row * 3) % 4) * 90})`}>
          <g className={styles.turn} style={{ animationDelay: `${(column + row) * 0.11 - 1}s` }}>
            <rect x="-50.5" y="-50.5" width="101" height="101" fill={even ? "var(--cobalt)" : "var(--blush)"} />
            <path d="M-50 -50H50A100 100 0 0 1 -50 50Z" fill={even ? "var(--blush)" : "var(--crimson)"} />
          </g>
        </g>
      );
    })}
  </>
);

export default Turn;
