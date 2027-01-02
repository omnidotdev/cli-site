import { useEffect, useState } from "react";

import { getAngle } from "./Dial";
import { STEPS, getNeedle, getQuestion } from "./useSession";

import type { Session } from "./useSession";

/** Where each question is asked on the page. */
const ANCHORS = ["#approve", "#build", "#pull-request"];

/**
 * A small copy of the dial that stays in the corner once the big one has
 * scrolled away, and steps aside for the install box.
 */
const MiniDial = ({ session }: { session: Session }) => {
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    const dial = document.querySelector('[data-pipe="dial"]');
    const install = document.querySelector('[data-pipe="install"]');
    if (!dial || !install) return;

    let isPastDial = false;
    let isAtInstall = false;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries)
        if (target === dial)
          isPastDial = !isIntersecting && boundingClientRect.top < 0;
        else isAtInstall = isIntersecting || boundingClientRect.top < 0;
      setIsShown(isPastDial && !isAtInstall);
    });
    observer.observe(dial);
    observer.observe(install);

    return () => observer.disconnect();
  }, []);

  const needle = getNeedle(session);
  const question = getQuestion(session);

  return (
    <a
      className="mini"
      href={ANCHORS[question ?? 2]}
      data-shown={isShown || undefined}
    >
      <svg viewBox="0 0 100 56" aria-hidden="true">
        <path className="arc" d="M8 50A42 42 0 0 1 92 50" />
        <g style={{ transform: `rotate(${getAngle(needle)}deg)` }}>
          <path d="M50 50V18" />
        </g>
        <circle cx="50" cy="50" r="6" />
      </svg>
      {question === null ? STEPS[Math.floor(needle)] : "Waiting for you"}
    </a>
  );
};

export default MiniDial;
