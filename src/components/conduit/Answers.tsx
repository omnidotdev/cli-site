import { Button } from "@omnidotdev/thornberry/button";

import type { SessionControls } from "./useSession";

interface Props extends Pick<SessionControls, "allow" | "deny"> {
  question: string;
  /** Offer to remember the answer, as the real dialog does. */
  hasAlways?: boolean;
}

/**
 * The answers Omni CLI gives you when it asks, worded like the real dialog.
 */
const Answers = ({ question, allow, deny, hasAlways }: Props) => (
  <fieldset className="answers">
    <legend className="sr-only">{question}</legend>
    <Button variant="unstyled" className="yes" onClick={allow}>
      [a] Allow once
    </Button>
    {hasAlways && (
      <Button variant="unstyled" onClick={allow}>
        [s] Always
      </Button>
    )}
    <Button variant="unstyled" onClick={deny}>
      [d] Deny
    </Button>
  </fieldset>
);

export default Answers;
