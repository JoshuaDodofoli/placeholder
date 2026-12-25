import classNames from "classnames";
import { socials } from "../utils/data";

const SocialLinks = ({ className }: { className?: string }) => {
  return (
    <ul className={classNames("flex gap-6", className)}>
      {socials.map(({ name, path }) => (
        <li key={name}>
          {path ? <a href={path} className="underline-offset-4 hover:underline">{name}</a> : name}
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
