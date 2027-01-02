import highlight from "./highlight";

interface Props {
  children: string;
  /** Color the first word as the program being run. */
  isCommand?: boolean;
}

/**
 * Colored code.
 */
const Code = ({ children, isCommand }: Props) => (
  <code>
    {highlight(children, isCommand).map(({ kind, text, at }) =>
      kind ? (
        <span key={at} data-token={kind}>
          {text}
        </span>
      ) : (
        text
      ),
    )}
  </code>
);

export default Code;
