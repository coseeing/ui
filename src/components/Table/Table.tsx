import { cn } from "../../lib/cn.js"

// Table — from Figma "Coseeing" → 芳名錄 Event list. White rounded panel with a
// bold header row, hairline divider, and plain body rows. Semantic <table> for
// screen readers; wide content scrolls inside the panel.
//
// Narrow screens: columns shrink to fit by default. Give columns a `minWidth`
// and the table keeps them that wide and scrolls inside the panel instead of
// squeezing every cell into a one-word-per-line column.

export type TableColumn = {
  key: string
  label: React.ReactNode
  /** Fixed column width (e.g. "9.6rem"); omit for a fluid column. */
  width?: string
  /**
   * Narrowest the column may get (e.g. "16rem"). Once the columns' minimum
   * widths exceed the panel, the table scrolls horizontally instead of
   * shrinking further.
   */
  minWidth?: string
}

type TableProps = {
  columns: TableColumn[]
  rows: Record<string, React.ReactNode>[]
  /**
   * Accessible name of the table, rendered as a visually hidden <caption>.
   * Also names the scroll panel, which is keyboard-focusable so keyboard users
   * can scroll a table wider than the screen.
   */
  caption?: string
  className?: string
}

export function Table({ columns, rows, caption, className }: TableProps) {
  return (
    <div
      // Focusable so the panel can be scrolled from the keyboard when the table
      // overflows (axe: scrollable-region-focusable). Named by the caption;
      // aria-label rather than aria-labelledby keeps this hook-free, so Table
      // stays a Server Component.
      tabIndex={0}
      {...(caption ? { role: "region", "aria-label": caption } : {})}
      className={cn(
        "w-full overflow-x-auto rounded-[1.2rem] border border-neutral-light-gray bg-neutral-white px-20 py-16 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-PRIMARY desktop:px-32 desktop:py-24",
        className,
      )}
    >
      <table className="w-full border-collapse">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-b border-neutral-light-gray">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                style={
                  col.width || col.minWidth
                    ? { width: col.width, minWidth: col.minWidth }
                    : undefined
                }
                className="typography-strong1 h-[4rem] pr-40 text-left align-middle text-teal-700 last:pr-0"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {columns.map((col, c) => (
                <td
                  key={col.key}
                  className={cn(
                    "typography-body2 h-[3.8rem] pr-40 align-middle last:pr-0",
                    c === 0 ? "text-teal-500" : "text-teal-700",
                  )}
                >
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
