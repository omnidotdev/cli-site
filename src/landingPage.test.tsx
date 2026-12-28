import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import CTASection from "@/components/landing/CTASection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import Footer from "@/components/landing/Footer";
import HeroSection from "@/components/landing/HeroSection";
import app from "@/lib/config/app.config";

describe("landing page", () => {
  test("hero renders the headline, description, and install command", () => {
    const html = renderToStaticMarkup(<HeroSection />);

    expect(html).toContain(app.headline);
    expect(html).toContain(app.description);
    expect(html).toContain(app.installCommand);
  });

  test("hero offers an install channel that tracks every release", () => {
    // crates.io lags the releases, and its `omni-cli` crate is another project
    expect(app.installCommand).not.toContain("cargo");
  });

  test("hero and call to action link to the docs and source", () => {
    for (const Section of [HeroSection, CTASection]) {
      const html = renderToStaticMarkup(<Section />);

      expect(html).toContain(`href="${app.links.docs}"`);
      expect(html).toContain(`href="${app.links.github}"`);
    }
  });

  test("features section renders the feature cards", () => {
    const html = renderToStaticMarkup(<FeaturesSection />);

    expect(html).toContain("From idea to pull request");

    for (const title of [
      "Plan first, then build",
      "You approve the changes",
      "Use any model",
    ])
      expect(html).toContain(title);
  });

  test("features section links the Omni products it names", () => {
    const html = renderToStaticMarkup(<FeaturesSection />);

    expect(html).toMatch(
      new RegExp(`href="${app.links.synapse}"[^>]*>Synapse</a>`),
    );
  });

  test("footer links to the legal policies", () => {
    const html = renderToStaticMarkup(<Footer />);

    for (const url of Object.values(app.legal))
      expect(html).toContain(`href="${url}"`);
  });
});
