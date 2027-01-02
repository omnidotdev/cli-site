import { Button } from "@omnidotdev/thornberry/button";

import Answers from "./Answers";
import Code from "./Code";

import type { SessionControls } from "./useSession";

const Wheel = () => (
  <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
    <circle cx="100" cy="100" r="82" className="wheel-body" />
    <path
      className="wheel-rim"
      d="M100 18V182M18 100H182M100 18a82 82 0 1 0 .1 0"
    />
    <circle cx="100" cy="100" r="27" className="wheel-hub" />
    <circle cx="100" cy="100" r="9" className="wheel-pin" />
  </svg>
);

/**
 * The session step by step: the plan, the edit, the tests and the pull
 * request. Every step that changes something asks first.
 */
const Steps = ({ session, allow, deny, restart }: SessionControls) => {
  const { allowed, isDenied } = session;

  return (
    <>
      <section
        id="plan"
        className="wrap step step-plan"
        data-pipe="plan-section"
      >
        <div className="card">
          <h3>Plan</h3>
          <ol>
            <li>
              Read how <code>export</code> builds its table today
            </li>
            <li>
              Add the <code>--json</code> flag in <code>src/export.rs</code>
            </li>
            <li>Run the tests</li>
          </ol>
        </div>

        <div className="text">
          <h2>It makes a plan first</h2>
          <p>
            In plan mode it explores your project without changing it, using
            language servers to follow definitions and references. Press{" "}
            <kbd>Tab</kbd> to start building when you like the plan.
          </p>
        </div>
      </section>

      <section
        id="approve"
        className="wrap step step-approve"
        data-open={allowed > 0 || undefined}
      >
        <div className="valve" data-pipe="valve">
          <Wheel />
        </div>

        <div className="text">
          <h2>Nothing changes until you say yes</h2>
          <p>
            It shows you the edit and waits for an answer. Try it, this is the
            question you get in the app.
          </p>

          <div className="permission">
            <p className="permission-title">Permission Required</p>
            <div className="permission-body">
              <p>src/export.rs</p>
              <p className="quiet">Changes:</p>
              <p className="added">
                +{" "}
                <Code>{"if args.json { return write_json(&rows, out); }"}</Code>
              </p>
            </div>
            <div className="permission-answer">
              {allowed === 0 ? (
                <Answers
                  question="Edit src/export.rs?"
                  allow={allow}
                  deny={deny}
                  hasAlways
                />
              ) : (
                <p className="result">Allowed. The edit is made.</p>
              )}
            </div>
          </div>

          <output className="note">
            {allowed === 0 && isDenied
              ? "Denied, so nothing was changed. You can still allow it."
              : "Always means it won't ask about that exact action again this session."}
          </output>
        </div>
      </section>

      <section
        id="build"
        className="wrap step step-build"
        data-pipe="build-section"
      >
        <div className="text">
          <h2>Then it does the work</h2>
          <p>
            It edits your files, runs your tests and reads the result. Commands
            that only look around, like <code>ls</code>, run on their own.
            Anything else asks first.
          </p>
        </div>

        <div className="card" data-pipe="build">
          <h3>Build</h3>
          <p className="task" data-done={allowed > 0 || undefined}>
            <span>Edit src/export.rs</span>
            <span>{allowed > 0 ? "Changed" : "Waiting"}</span>
          </p>
          <p className="task" data-done={allowed > 1 || undefined}>
            <span>Run cargo test</span>
            <span>
              {allowed > 1 ? "Passed" : allowed === 1 ? "Asking you" : "Next"}
            </span>
          </p>
          <div className="card-answer">
            {allowed === 1 && (
              <Answers question="Run cargo test?" allow={allow} deny={deny} />
            )}
            {allowed === 0 && (
              <a className="jump" href="#approve">
                Allow the edit first
              </a>
            )}
            {allowed > 1 && <p className="quiet">1 file changed</p>}
          </div>
        </div>
      </section>

      <section
        id="pull-request"
        className="wrap step step-pull"
        data-pipe="pull-section"
      >
        <div className="card" data-pipe="pull">
          <p className="quiet">Example pull request</p>
          <h3>
            feat(export): add a <span className="nowrap">--json</span> flag
          </h3>
          <p className="task" data-done={allowed > 1 || undefined}>
            <span>Tests</span>
            <span>{allowed > 1 ? "Passed" : "Not run yet"}</span>
          </p>
          <p className="task" data-done={allowed > 2 || undefined}>
            <span>Pull request</span>
            <span>
              {allowed > 2
                ? "Open"
                : allowed === 2
                  ? "Asking you"
                  : "Not open yet"}
            </span>
          </p>
          <div className="card-answer">
            {allowed === 2 && (
              <Answers
                question="Open a pull request?"
                allow={allow}
                deny={deny}
              />
            )}
            {allowed < 2 && (
              <a className="jump" href={allowed === 0 ? "#approve" : "#build"}>
                {allowed === 0 ? "Allow the edit first" : "Run the tests first"}
              </a>
            )}
            {allowed === 3 && (
              <Button variant="unstyled" className="jump" onClick={restart}>
                Start the example over
              </Button>
            )}
          </div>
        </div>

        <div className="text">
          <h2>And it opens the pull request</h2>
          <p>
            With the GitHub CLI installed, it can also read pull requests and
            work through issues.
          </p>
        </div>
      </section>
    </>
  );
};

export default Steps;
