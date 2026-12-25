import { rows } from "./letters";
import styles from "./Loop.module.css";

// Three words fighting over one poster. When one grows, the others squash.
const Stretch = () => (
  <>
    <rect width="440" height="540" fill="var(--plum)" />
    <g transform="translate(20 20)">
      {rows.map((row, idx) => (
        <path key={idx} d={row} fill={["var(--blush)", "#fff", "var(--blush)"][idx]} className={styles[`row${idx + 1}`]} />
      ))}
    </g>
  </>
);

export default Stretch;
