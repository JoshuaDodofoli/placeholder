import classNames from "classnames";

interface WrapperProps {
  children: React.ReactNode;
  className?: string;
}

const Wrapper = ({ children, className }: WrapperProps) => {
  return (
    <div className={classNames("mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-7", className)}>{children}</div>
  )
}

export default Wrapper
