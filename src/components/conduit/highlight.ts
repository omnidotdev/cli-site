const TOKEN =
  /(?<string>"[^"]*")|(?<flag>(?<=^|\s)--?[\w-]+)|(?<url>https?:\S+)|(?<keyword>\b(?:if|return|pub|fn|let)\b)|(?<call>\w+(?=\())/g;

export interface Token {
  /** What it is, or undefined for plain text. */
  kind?: string;
  text: string;
  at: number;
}

/**
 * Splits a command or a line of code into colored parts. `isCommand` marks the
 * first word as the program being run.
 */
const highlight = (code: string, isCommand = false): Token[] => {
  const tokens: Token[] = [];
  let at = 0;

  const plain = (end: number) => {
    if (end > at) tokens.push({ text: code.slice(at, end), at });
    at = end;
  };

  if (isCommand) {
    const [program] = code.split(" ");
    tokens.push({ kind: "program", text: program, at });
    at = program.length;
  }

  for (const match of code.matchAll(TOKEN)) {
    if (match.index < at) continue;
    plain(match.index);

    const kind = Object.entries(match.groups ?? {}).find(
      ([, value]) => value !== undefined,
    )?.[0];
    tokens.push({ kind, text: match[0], at });
    at += match[0].length;
  }
  plain(code.length);

  return tokens;
};

export default highlight;
