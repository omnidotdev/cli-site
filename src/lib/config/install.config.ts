/**
 * Every way to install on the page. `bun install:check` confirms each one
 * still exists, so a broken command can't stay unnoticed.
 */
const INSTALLS = [
  {
    id: "homebrew",
    name: "Homebrew",
    note: "macOS and Linux",
    command: "brew install omnidotdev/tap/omni-cli",
  },
  {
    id: "aur",
    name: "AUR",
    note: "Arch Linux",
    command: "paru -S omnidotdev-cli-bin",
  },
  {
    // The `omni-cli` crate on crates.io is another project
    id: "cargo",
    name: "Cargo",
    note: "Builds from source",
    command:
      "cargo install --git https://github.com/omnidotdev/cli --locked omnidotdev-cli",
  },
] as const;

export default INSTALLS;
