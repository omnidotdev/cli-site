import app from "@/lib/config/app.config";
import Code from "./Code";

/**
 * The models it works with, the ways to run it, and what else it does.
 */
const Ways = () => (
  <>
    <section className="wrap ways">
      <h2>Use any model, run it your way</h2>

      <div className="ways-grid" data-pipe="models">
        <div>
          <h3>Pick a model</h3>
          <ul>
            <li>
              <b>Your own provider key</b>
              <span>You pay your provider directly</span>
            </li>
            <li>
              <b>A model on your computer</b>
              <span>It runs on your own hardware, with no key</span>
            </li>
            <li>
              <b>
                <a href={app.links.synapse}>Synapse</a>
              </b>
              <span>One key for many models</span>
            </li>
          </ul>
        </div>

        <div className="out">
          <h3>Run it</h3>
          <ul>
            <li>
              <Code isCommand>omni</Code>
              <span>The full app, in your terminal</span>
            </li>
            <li>
              <Code isCommand>{'omni agent "summarize the README"'}</Code>
              <span>One task, for your scripts</span>
            </li>
            <li>
              <Code isCommand>omni serve</Code>
              <span>An HTTP API, for your own tools</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section className="wrap more">
      <div>
        <h3>Leave and come back</h3>
        <p>
          Every project keeps its sessions, so you can pick one up tomorrow.
        </p>
      </div>
      <div>
        <h3>Teach it your way</h3>
        <p>
          Write a skill once and it follows your steps from then on. Plugins add
          more.
        </p>
      </div>
      <div>
        <h3>Open source</h3>
        <p>
          Written in Rust, under Apache 2.0. Read all of it on{" "}
          <a href={app.links.github}>GitHub</a>.
        </p>
      </div>
    </section>
  </>
);

export default Ways;
