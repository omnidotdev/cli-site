import { Button } from "@omnidotdev/thornberry/button";
import { ArrowRight } from "lucide-react";

import app from "@/lib/config/app.config";

/**
 * Hero section.
 */
const HeroSection = () => (
  <section className="flex flex-col items-center gap-8 px-6 pt-24 pb-16 text-center md:pt-32">
    <div className="flex max-w-3xl flex-col gap-4">
      <h1 className="font-bold text-4xl tracking-tight md:text-6xl">
        {app.headline}
      </h1>
      <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
        {app.description}
      </p>
    </div>

    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="lg" asChild>
        <a href={app.links.docs} target="_blank" rel="noopener noreferrer">
          Get Started
          <ArrowRight className="size-4" />
        </a>
      </Button>

      <Button variant="outline" size="lg" asChild>
        <a href={app.links.github} target="_blank" rel="noopener noreferrer">
          View on GitHub
        </a>
      </Button>
    </div>

    <div className="flex max-w-full flex-col items-center gap-3">
      <div className="max-w-full overflow-x-auto whitespace-nowrap rounded-lg border bg-card px-4 py-3 font-mono text-xs sm:px-6 sm:text-sm">
        <span className="select-none text-muted-foreground">$ </span>
        <span>{app.installCommand}</span>
      </div>
      <a
        href={app.links.install}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted-foreground text-sm underline underline-offset-4 transition-colors hover:text-foreground"
      >
        Other ways to install
      </a>
    </div>
  </section>
);

export default HeroSection;
