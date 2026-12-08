import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import CTASection from "@/components/landing/CTASection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import Footer from "@/components/landing/Footer";
import HeroSection from "@/components/landing/HeroSection";
import app from "@/lib/config/app.config";

describe("landing page", () => {
  test("hero renders the tagline, description, and install command", () => {
    const html = renderToStaticMarkup(<HeroSection />);

    expect(html).toContain(app.tagline);
    expect(html).toContain(app.description);
    expect(html).toContain("cargo install omni-cli");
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

    expect(html).toContain("Everything you need");

    for (const title of ["Deploy Anywhere", "Secure by Default", "Extensible"])
      expect(html).toContain(title);
  });

  test("footer links to the legal policies", () => {
    const html = renderToStaticMarkup(<Footer />);

    for (const url of Object.values(app.legal))
      expect(html).toContain(`href="${url}"`);
  });
});
