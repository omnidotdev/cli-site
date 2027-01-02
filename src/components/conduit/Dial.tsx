import { STEPS, getNeedle } from "./useSession";

import type { KeyboardEvent } from "react";
import type { SessionControls } from "./useSession";

const CENTER = 500;

const point = (radius: number, degrees: number) => {
  const angle = (degrees * Math.PI) / 180;

  return `${(CENTER - radius * Math.cos(angle)).toFixed(1)} ${(CENTER - radius * Math.sin(angle)).toFixed(1)}`;
};

const SECTORS = STEPS.map((name, index) => {
  const [from, to] = [index * 45, (index + 1) * 45];

  return {
    name,
    shape: `M${point(470, from)}A470 470 0 0 1 ${point(470, to)}L${point(210, to)}A210 210 0 0 0 ${point(210, from)}Z`,
    textPath: `M${point(372, from)}A372 372 0 0 1 ${point(372, to)}`,
  };
});

const TICKS = Array.from({ length: 37 }, (_, index) => {
  const isLong = index % 3 === 0;

  return `M${point(486, index * 5)}L${point(isLong ? 506 : 498, index * 5)}`;
}).join("");

/** How far the needle turns from straight up. */
export const getAngle = (needle: number) => -67.5 + 45 * needle;

/**
 * The half-circle dial in the hero. Each step is a button, and the needle
 * can't pass the mark before Build until the edit is allowed.
 */
const Dial = ({ session, pick }: SessionControls) => {
  const needle = getNeedle(session);
  const active = Math.floor(needle);

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset can't be an svg
    <svg
      viewBox="-12 -12 1024 580"
      className="dial"
      role="group"
      aria-label="Steps of the example session"
      data-pipe="dial"
    >
      <path className="ticks" d={TICKS} />

      {SECTORS.map(({ name, shape, textPath }, index) => (
        <g key={name}>
          {/* biome-ignore lint/a11y/useSemanticElements: a button can't be drawn as a sector */}
          <path
            className="sector"
            d={shape}
            role="button"
            tabIndex={0}
            aria-label={name}
            aria-pressed={index === active}
            onClick={() => pick(index)}
            onKeyDown={(event: KeyboardEvent) => {
              if (event.key !== "Enter" && event.key !== " ") return;
              event.preventDefault();
              pick(index);
            }}
          />
          <path id={`dial-${index}`} d={textPath} fill="none" />
          <text
            className="label"
            data-active={index === active || undefined}
            data-long={name.length > 8 || undefined}
          >
            <textPath
              href={`#dial-${index}`}
              startOffset="50%"
              textAnchor="middle"
            >
              {name}
            </textPath>
          </text>
        </g>
      ))}

      <path
        className="stop"
        d="M500 26V292"
        data-open={session.allowed > 0 || undefined}
      />

      <g
        className="needle"
        style={{ transform: `rotate(${getAngle(needle)}deg)` }}
      >
        <path d="M500 500V340" />
        <path className="tip" d="M472 350L500 300L528 350Z" />
      </g>
      <circle cx="500" cy="500" r="62" className="hub" />
      <circle cx="500" cy="500" r="18" className="pin" />
      <rect x="0" y="524" width="1000" height="30" rx="15" className="hub" />
    </svg>
  );
};

export default Dial;
