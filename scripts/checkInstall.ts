/**
 * Checks that every way to install Omni CLI on the site still works: the
 * package is published, and the files it downloads exist. Run with
 * `bun install:check`.
 */

import INSTALLS from "@/lib/config/install.config";

const REPO = "omnidotdev/cli";

const get = async (url: string) => {
  const response = await fetch(url, {
    headers: { "User-Agent": "install-check" },
  });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);

  return response;
};

/** A package recipe, and every release file it downloads. */
const checkRecipe = async (url: string, pattern: RegExp) => {
  const recipe = await (await get(url)).text();
  const version = recipe.match(pattern)?.[1];
  if (!version) throw new Error("No version in the package");

  const urls = [...recipe.matchAll(/https:[^"'\s]+\/releases\/[^"'\s]+/g)].map(
    ([url]) => url.replace(/#\{version\}|\$\{?pkgver\}?/g, version),
  );
  if (!urls.length) throw new Error("No downloads in the package");
  await Promise.all(urls.map(get));
};

const CHECKS: Record<
  (typeof INSTALLS)[number]["id"],
  (name: string) => Promise<unknown>
> = {
  homebrew: (name) =>
    checkRecipe(
      `https://raw.githubusercontent.com/omnidotdev/homebrew-tap/master/Formula/${name}.rb`,
      /version "([^"]+)"/,
    ),
  aur: (name) =>
    checkRecipe(
      `https://aur.archlinux.org/cgit/aur.git/plain/PKGBUILD?h=${name}`,
      /^pkgver=(.+)$/m,
    ),
  cargo: async (name) => {
    const manifest = await (
      await get(`https://raw.githubusercontent.com/${REPO}/master/Cargo.toml`)
    ).text();
    if (!manifest.includes(`name = "${name}"`))
      throw new Error(`No ${name} package in the repository`);
  },
};

await Promise.all(
  INSTALLS.map(async ({ id, command }) => {
    try {
      await CHECKS[id](command.split(/[\s/]/).at(-1) ?? "");
      console.warn(`ok   ${command}`);
    } catch (error) {
      process.exitCode = 1;
      console.error(`FAIL ${command}: ${(error as Error).message}`);
    }
  }),
);
