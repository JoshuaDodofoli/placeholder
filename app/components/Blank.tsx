import classNames from "classnames";

interface BlankProps {
  children?: React.ReactNode;
  className?: string;
}

// The crossed box designers draw where a picture will go. Children fill the blank.
const Blank = ({ children, className }: BlankProps) => {
  return (
    <div className={classNames("relative", className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full border-2 border-current">
        <path d="M0 0L100 100M100 0L0 100" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {children}
    </div>
  );
};

export default Blank;
