import { cn } from "../../lib/cn.js"

// Field primitives — NOT in Figma; SSO gap-fill built on brand tokens. Mirrors
// the `.ory-elements label` and `--interface-*-validation-*` treatment.

export function Label({
  className,
  children,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        "typography-strong2 block text-teal-700",
        className,
      )}
      {...props}
    >
      {children}
    </label>
  )
}

type ValidationMessageProps = {
  /** "info" is a neutral notice (e.g. 驗證碼已寄出), not a problem. */
  variant?: "danger" | "success" | "info"
  /**
   * Set false when rendering inside an always-mounted live region (as Field
   * does) — a dynamically inserted role="alert" alone is unreliable.
   * Danger announces as an alert, info as a polite status; success is silent.
   */
  announce?: boolean
  className?: string
  children: React.ReactNode
}

const ANNOUNCE_ROLE = { danger: "alert", success: undefined, info: "status" } as const

// All meet WCAG AA on every brand surface — white, off-white, and beige:
// red-600 is 6.13 / 5.69 / 4.95, green-800 is 5.98 / 5.55 / 4.83, and info's
// teal-700 (the body text colour) 16.06 / 14.91 / 12.96. green-700 is NOT safe
// here; it only passes on pure white (4.53) and drops to 4.21 on the page
// background. See --color-green-800.
const VARIANT_COLOR = {
  danger: "text-red-600",
  success: "text-green-800",
  info: "text-teal-700",
} as const

export function ValidationMessage({
  variant = "danger",
  announce = true,
  className,
  children,
}: ValidationMessageProps) {
  return (
    <p
      role={announce ? ANNOUNCE_ROLE[variant] : undefined}
      className={cn("typography-body2", VARIANT_COLOR[variant], className)}
    >
      {children}
    </p>
  )
}

/**
 * The `aria-describedby` value for the control inside `<Field htmlFor={id}>`:
 * its hint and its error. Field gives both those ids, and the error one is an
 * always-mounted (empty until there is an error) live region, so the control
 * can carry this one fixed value — no branching on whether an error is shown.
 * When the hint is hidden by an error, its id simply resolves to nothing.
 *
 *   <Field label="Email" htmlFor="email" hint="…" error={error}>
 *     <Input id="email" invalid={!!error} aria-describedby={fieldDescribedBy("email")} />
 *   </Field>
 */
export function fieldDescribedBy(id: string) {
  return `${id}-hint ${id}-error`
}

type FieldProps = {
  label?: React.ReactNode
  /** The control's id. Also gives the hint and error the ids `fieldDescribedBy` returns. */
  htmlFor?: string
  error?: React.ReactNode
  hint?: React.ReactNode
  className?: string
  children: React.ReactNode
}

/** Label + control + validation message, stacked. */
export function Field({
  label,
  htmlFor,
  error,
  hint,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("grid gap-8", className)}>
      {label ? <Label htmlFor={htmlFor}>{label}</Label> : null}
      {children}
      {hint && !error ? (
        <p
          id={htmlFor ? `${htmlFor}-hint` : undefined}
          className="typography-body2 text-neutral-dark-gray"
        >
          {hint}
        </p>
      ) : null}
      {/* Always-mounted live region so screen readers reliably announce
          errors that appear later; the message itself skips role="alert".
          It carries the error id, so aria-describedby can point at it even
          while it is empty. Empty, it would still take a grid row and add
          the 8px gap under the last line. `empty:absolute` takes it out of
          the grid flow while empty (a negative margin cannot cancel a grid
          gap) — not display:none, which would drop the region from the a11y
          tree and make it "inserted with its text" again when an error
          arrives. Absolute is how sr-only hides things too. */}
      <div
        id={htmlFor ? `${htmlFor}-error` : undefined}
        aria-live="polite"
        className="empty:absolute"
      >
        {error ? <ValidationMessage announce={false}>{error}</ValidationMessage> : null}
      </div>
    </div>
  )
}
