import { wordmarks, type WordmarkName } from "../utils/wordmarks";

interface WordmarkProps {
  name: WordmarkName;
  className?: string;
}

const Wordmark = ({ name, className }: WordmarkProps) => {
  const { width, height, path } = wordmarks[name];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
};

export default Wordmark;
