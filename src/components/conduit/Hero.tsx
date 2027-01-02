import Answers from "./Answers";
import Dial from "./Dial";
import { QUESTIONS, getDone, getQuestion, getReply } from "./useSession";

import type { SessionControls } from "./useSession";

/**
 * What it is, next to an example session that plays up to its first question.
 */
const Hero = (controls: SessionControls) => {
  const question = getQuestion(controls.session);

  return (
    <section className="wrap hero">
      <h1>
        The coding agent that lives <em>in your terminal</em>
      </h1>

      <div className="hero-grid">
        <div>
          <p className="lead">
            Tell it what to build. Omni CLI reads your code, plans the work and
            does it, and it asks before it changes anything. Free and open
            source.
          </p>

          <div className="actions">
            <a className="pill" href="#install">
              Install Omni CLI
            </a>
            <a className="pill second" href="#plan">
              See how it works
            </a>
          </div>

          <div className="terminal">
            <div className="terminal-title">
              <span>omni</span>
              <span>Example session</span>
            </div>
            <div className="terminal-body">
              <p>
                <b>&gt;</b> add a --json flag to the export command
              </p>
              {getDone(controls.session).map((line) => (
                <p key={line} className="done">
                  {line}
                </p>
              ))}
              <output className="reply">{getReply(controls.session)}</output>
              {question !== null && (
                <Answers
                  question={QUESTIONS[question]}
                  allow={controls.allow}
                  deny={controls.deny}
                />
              )}
            </div>
          </div>
        </div>

        <Dial {...controls} />
      </div>
    </section>
  );
};

export default Hero;
