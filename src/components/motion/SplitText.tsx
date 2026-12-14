import { createElement, Fragment, type ElementType } from 'react'

type SplitTextProps = {
  /** Text to split into masked words. Wrap words in *asterisks* to set them in italic. Use | for a forced line break. */
  text: string
  as?: ElementType
  className?: string
  /** Extra classes for italic words. */
  emClassName?: string
  id?: string
}

/**
 * Renders a heading as individually masked words so GSAP can slide each word up into view.
 * The full sentence stays in the DOM in reading order, so screen readers read it normally.
 */
export function SplitText({ text, as = 'h2', className = '', emClassName = 'italic', id }: SplitTextProps) {
  const lines = text.split('|')
  let inEm = false
  const children = lines.map((line, li) => {
    const tokens = line.trim().split(/\s+/)
    return (
      <Fragment key={li}>
        {tokens.map((raw, i) => {
          // Italic spans may cover several words: *for you.*
          if (raw.startsWith('*')) inEm = true
          const isEm = inEm
          if (/\*[.,!?]?$/.test(raw)) inEm = false
          const word = raw.replace(/\*/g, '')
          return (
            <Fragment key={i}>
              <span className="split-line">
                <span className={`split-word ${isEm ? emClassName : ''}`}>{word}</span>
              </span>
              {i < tokens.length - 1 ? ' ' : ''}
            </Fragment>
          )
        })}
        {li < lines.length - 1 ? <br /> : null}
      </Fragment>
    )
  })
  return createElement(as, { className, id, 'data-split': '', 'data-reveal': 'words' }, children)
}
