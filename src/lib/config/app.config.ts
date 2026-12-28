/**
 * Application configuration.
 */
const app = {
  // Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`).
  // `bun brand:sync` pulls this product's logo kit into `public/brand`
  productId: "omni-cli",
  name: "Omni CLI",
  // Product symbol, mirrors the omni-api catalog SSOT (`catalog/products.ts`
  // omni-cli `icon`). Used in the "Made with <symbol> by Omni" footer credit.
  icon: "⏣",
  // Mirrors the omni-api catalog SSOT (`catalog/products.ts` omni-cli `tagline`)
  tagline: "Your conduit to the universe",
  headline: "The coding agent that lives in your terminal",
  description:
    "Omni CLI reads your codebase, plans the work, edits files, and runs commands, and it asks before it changes anything. Free and open source.",
  // Homebrew tracks every release, on macOS and Linux
  installCommand: "brew install omnidotdev/tap/omni-cli",
  keywords: [
    "coding agent",
    "AI coding agent",
    "terminal coding agent",
    "agentic CLI",
    "open source",
    "CLI",
    "TUI",
    "developer tools",
    "local models",
    "Rust",
  ],
  organization: {
    name: "Omni",
    url: "https://omni.dev",
    website: "https://omni.dev",
  },
  links: {
    docs: "https://docs.omni.dev/products/omni-cli",
    github: "https://github.com/omnidotdev/cli",
    install: "https://github.com/omnidotdev/cli#installation",
    synapse: "https://synapse.omni.dev",
  },
  // Legal links mirror the omni-api catalog SSOT
  legal: {
    privacy: "https://omni.dev/legal/privacy",
    terms: "https://omni.dev/legal/terms",
    cookies: "https://omni.dev/legal/cookies",
  },
};

export default app;
