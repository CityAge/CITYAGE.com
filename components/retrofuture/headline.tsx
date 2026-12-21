import { Fragment } from 'react'

/** Renders a cover headline: a new line starts a new line, *words* are set in italic. */
export function Headline({ text }: { text: string }) {
  return <>
    {text.split('\n').map((line, i) => (
      <Fragment key={i}>
        {i > 0 && <br />}
        {line.split(/(\*[^*]+\*)/).map((part, j) =>
          part.startsWith('*') && part.endsWith('*') && part.length > 2
            ? <em key={j}>{part.slice(1, -1)}</em>
            : <Fragment key={j}>{part}</Fragment>)}
      </Fragment>
    ))}
  </>
}
