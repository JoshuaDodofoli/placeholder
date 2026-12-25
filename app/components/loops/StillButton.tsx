'use client'
import { useEffect, useState } from "react";

// Pauses every loop on the page, for anyone who finds the movement too much.
const StillButton = () => {
  const [still, setStill] = useState(false);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-still", still);
    return () => document.documentElement.removeAttribute("data-still");
  }, [still]);

  return (
    <button type="button" onClick={() => setStill(!still)} className="cursor-pointer self-start tracking-[-0.02em] underline decoration-2 underline-offset-4 motion-reduce:hidden">
      {still ? "Fine, carry on" : "Make it sit still"}
    </button>
  );
};

export default StillButton;
