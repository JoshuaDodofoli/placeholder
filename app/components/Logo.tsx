import { wordmarks } from "../utils/wordmarks";

const { width, height, letters } = wordmarks.placeholder;
const blankAt = 6; // the "o"

// The studio's name in the same letters as the footer, with an empty picture frame holding
// the place of the "o". The letters hop when the link around it, with the "group/logo"
// class, is pointed at.
const Logo = () => (
  <>
    <span className="sr-only">Placeholder</span>
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" fill="currentColor" className="block h-[1.375rem] w-auto overflow-visible md:h-[1.625rem]">
      {letters.map((letter, idx) => (
        <g key={idx} className="logo-letter" style={{ animationDelay: `${idx * 30}ms` }}>
          {idx === blankAt ? (
            <g fill="none" stroke="currentColor" strokeWidth="15" className="logo-blank">
              <rect x="746" y="54" width="166" height="129" />
              <path d="M746 54L912 183M912 54L746 183" strokeWidth="10" />
            </g>
          ) : (
            <path d={letter} />
          )}
        </g>
      ))}
    </svg>
  </>
);

export default Logo;
