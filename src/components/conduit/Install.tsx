import app from "@/lib/config/app.config";
import INSTALLS from "@/lib/config/install.config";
import Code from "./Code";
import CopyButton from "./CopyButton";

/**
 * Every way to install it.
 */
const Install = () => (
  <section className="wrap install-section" id="install">
    <div className="install" data-pipe="install">
      <h2>Install Omni CLI</h2>

      <ul>
        {INSTALLS.map(({ id, name, note, command }) => (
          <li key={id}>
            <p>
              <b>{name}</b>
              <small>{note}</small>
            </p>
            <Code isCommand>{command}</Code>
            <CopyButton text={command} className="copy" />
          </li>
        ))}
      </ul>

      <p className="install-next">
        Then run <Code isCommand>omni</Code> in your project. The{" "}
        <a href={app.links.docs}>docs</a> show how to connect a model.
      </p>
    </div>
  </section>
);

export default Install;
