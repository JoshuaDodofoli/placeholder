import classNames from "classnames";

interface FrameProps {
  children: React.ReactNode;
  className?: string;
}

// Page width and side margins. Colour goes on the parent so it runs edge to edge.
const Frame = ({ children, className }: FrameProps) => {
  return <div className={classNames("relative mx-auto w-full max-w-[1760px] px-4 md:px-6", className)}>{children}</div>;
};

export default Frame;
