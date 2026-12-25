import classNames from "classnames";

// Letters roll up and are replaced by a copy of themselves when the link or button
// around it is pointed at. That link or button needs the "group/roll" class.
const RollText = ({ children, className }: { children: string; className?: string }) => {
  return (
    <span className={classNames("roll", className)}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {Array.from(children).map((letter, idx) => (
          <span key={idx} style={{ transitionDelay: `${idx * 15}ms` }}>{letter}</span>
        ))}
      </span>
    </span>
  );
};

export default RollText;
