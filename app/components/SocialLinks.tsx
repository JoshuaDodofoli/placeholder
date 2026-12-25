'use client'
import classNames from "classnames";
import { socials } from "../utils/data";
import { useConceptNote } from "./ConceptNote";

// There are no real accounts behind these, so each one opens the concept note.
const SocialLinks = ({ className }: { className?: string }) => {
  const openConceptNote = useConceptNote();

  return (
    <ul className={classNames("flex gap-6", className)}>
      {socials.map((name) => (
        <li key={name}>
          <button type="button" onClick={openConceptNote} aria-haspopup="dialog" className="-my-2 cursor-pointer py-2 underline-offset-4 hover:underline">{name}</button>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
