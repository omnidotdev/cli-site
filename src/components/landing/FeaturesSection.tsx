import {
  CardContent,
  CardDescription,
  CardHeader,
  CardRoot,
  CardTitle,
} from "@omnidotdev/thornberry/card";
import {
  Blocks,
  Bot,
  Braces,
  Cpu,
  GitPullRequest,
  History,
  Map as MapIcon,
  ShieldCheck,
} from "lucide-react";

import app from "@/lib/config/app.config";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: ReactNode;
}

const features: Feature[] = [
  {
    icon: Bot,
    title: "Works through whole tasks",
    description:
      "Describe a feature or a bug. It searches your code, edits across files, runs your tests, and keeps a to-do list as it goes",
  },
  {
    icon: MapIcon,
    title: "Plan first, then build",
    description:
      "Plan mode explores your project without changing it. Press Tab to switch to Build mode when you like the plan",
  },
  {
    icon: ShieldCheck,
    title: "You approve the changes",
    description:
      "It asks before it writes a file or runs a command. Allow it once, allow it for the session, or say no",
  },
  {
    icon: Braces,
    title: "Understands your code",
    description:
      "It uses language servers to find definitions, references, and types in Rust, TypeScript, Python, Go, and more",
  },
  {
    icon: Cpu,
    title: "Use any model",
    description: (
      <>
        Bring your own provider key, run a model on your own machine, or connect
        to many models through{" "}
        <a
          href={app.links.synapse}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 transition-colors hover:text-foreground"
        >
          Synapse
        </a>
      </>
    ),
  },
  {
    icon: GitPullRequest,
    title: "Handles GitHub too",
    description:
      "Open a pull request, read a diff, check on CI, and work through issues without leaving the session",
  },
  {
    icon: History,
    title: "Picks up where you left off",
    description:
      "Every project keeps its sessions, so you can resume one later, export it, or share it with a link",
  },
  {
    icon: Blocks,
    title: "Fits how you work",
    description:
      "Teach it your workflow with skills, add plugins, script it with one command, or run it as an HTTP API",
  },
];

/**
 * Features section.
 */
const FeaturesSection = () => (
  <section className="px-6 py-24">
    <div className="mx-auto max-w-6xl">
      <div className="mb-12 text-center">
        <h2 className="mb-4 font-bold text-3xl tracking-tight">
          From idea to pull request
        </h2>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Hand it real work in a real codebase, and stay in charge of what
          changes
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, description }) => (
          <CardRoot key={title} className="border-border/50 bg-card/50">
            <CardHeader className="pb-2">
              <Icon className="mb-2 size-5 text-primary" />
              <CardTitle asChild>
                <h3 className="text-base">{title}</h3>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{description}</CardDescription>
            </CardContent>
          </CardRoot>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
