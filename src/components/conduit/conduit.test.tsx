import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import app from "@/lib/config/app.config";
import INSTALLS from "@/lib/config/install.config";
import highlight from "./highlight";
import Install from "./Install";
import { START, allow, getNeedle, getQuestion, getReply } from "./useSession";
import Ways from "./Ways";

describe("example session", () => {
  const asking = { ...START, step: 2 };

  test("asks before the edit, the tests and the pull request", () => {
    let session = asking;
    const replies = [getReply(session)];
    while (getQuestion(session) !== null) {
      session = allow(session);
      replies.push(getReply(session));
    }

    expect(replies).toEqual([
      "Edit src/export.rs?",
      "Run cargo test?",
      "Open a pull request?",
      "Your pull request is open.",
    ]);
  });

  test("the needle can't reach a step that isn't allowed yet", () => {
    for (const step of [2, 3])
      expect(getNeedle({ ...START, step })).toBeLessThan(2);
    expect(getNeedle({ ...START, step: 3, allowed: 2 })).toBeLessThan(3);
    expect(getNeedle({ ...START, step: 3, allowed: 3 })).toBe(3);
  });

  test("a no changes nothing and keeps the question open", () => {
    const denied = { ...asking, isDenied: true };

    expect(getReply(denied)).toStartWith("Denied");
    expect(getQuestion(denied)).toBe(0);
  });
});

describe("page", () => {
  test("code keeps every character when it is colored", () => {
    for (const { command } of INSTALLS)
      expect(
        highlight(command, true)
          .map(({ text }) => text)
          .join(""),
      ).toBe(command);
  });

  test("every install command is on the page, and none uses the other omni-cli crate", () => {
    const html = renderToStaticMarkup(<Install />);

    for (const { command, name } of INSTALLS) {
      expect(html).toContain(name);
      expect(command).not.toMatch(/cargo install omni-cli/);
    }
  });

  test("links the Omni products it names", () => {
    expect(renderToStaticMarkup(<Ways />)).toMatch(
      new RegExp(`href="${app.links.synapse}"[^>]*>Synapse</a>`),
    );
  });
});
