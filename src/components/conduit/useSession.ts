import { useCallback, useEffect, useRef, useState } from "react";

/** The steps on the dial, in order. */
export const STEPS = ["Prompt", "Plan", "Build", "Pull request"] as const;

/** What Omni CLI asks about, in order. Each answer lets the work go further. */
export const QUESTIONS = [
  "Edit src/export.rs?",
  "Run cargo test?",
  "Open a pull request?",
] as const;

export interface Session {
  /** The step the visitor picked. */
  step: number;
  /** How many questions got a yes. */
  allowed: number;
  /** Whether the last answer was no. */
  isDenied: boolean;
}

export const START: Session = { step: 0, allowed: 0, isDenied: false };

/** The index of the question on screen, or null when nothing is asked. */
export const getQuestion = ({ step, allowed }: Session) =>
  allowed < QUESTIONS.length && step >= 2 ? allowed : null;

/**
 * Where the needle rests. It stops between two steps while a question is
 * open, because that step hasn't been allowed yet.
 */
export const getNeedle = (session: Session) => {
  if (session.step < 2) return session.step;
  return [1.5, 2, 2.5][session.allowed] ?? session.step;
};

/** What the example terminal says. */
export const getReply = (session: Session) => {
  const question = getQuestion(session);

  if (question !== null) {
    if (session.isDenied) return "Denied. You can still allow it.";

    return QUESTIONS[question];
  }

  return [
    "Reading your code.",
    "Here's the plan, in three steps. Nothing has changed yet.",
    "Your pull request is open.",
    "Your pull request is open.",
  ][session.step];
};

/** What the example terminal has done so far. */
export const getDone = ({ allowed }: Session) =>
  ["Edited src/export.rs", "Ran cargo test, all passing"].slice(0, allowed);

export const allow = ({ allowed }: Session): Session => ({
  step: allowed < 2 ? 2 : 3,
  allowed: Math.min(allowed + 1, QUESTIONS.length),
  isDenied: false,
});

/**
 * One example session, shared by the dial, the terminal and every section. It
 * plays up to the first question, then waits for the visitor.
 */
const useSession = () => {
  const [session, setSession] = useState(START);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stopIntro = useCallback(() => {
    for (const timer of timers.current) clearTimeout(timer);
  }, []);

  useEffect(() => {
    const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    timers.current = [1, 2].map((step) =>
      setTimeout(
        () => setSession((current) => ({ ...current, step })),
        isCalm ? 0 : [1400, 4200][step - 1],
      ),
    );

    return stopIntro;
  }, [stopIntro]);

  const update = (next: Session | ((current: Session) => Session)) => {
    stopIntro();
    setSession(next);
  };

  return {
    session,
    pick: (step: number) =>
      update((current) => ({ ...current, step, isDenied: false })),
    allow: () => update(allow),
    deny: () =>
      update((current) => ({
        ...current,
        step: Math.max(current.step, 2),
        isDenied: true,
      })),
    restart: () => update({ ...START, step: 2 }),
  };
};

export type SessionControls = ReturnType<typeof useSession>;

export default useSession;
