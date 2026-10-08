import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"

/**
 * Typography — the `typography-*` text styles from styles/typography.css.
 *
 * They are Tailwind utilities, so they combine with variants
 * (`tablet:typography-headline2`, `[&_h1]:typography-headline4`), and a
 * single-purpose utility next to one still wins (`typography-body1 font-bold`).
 */
const meta: Meta = {
  title: "Foundations/Typography",
  parameters: { layout: "padded" },
}
export default meta
type Story = StoryObj

const STYLES = [
  "display1", "display2", "headline1", "headline2", "headline3", "headline4",
  "feature1", "feature2", "feature3",
  "strong1", "strong2", "strong3",
  "emphasised1", "emphasised2", "emphasised3",
  "body1", "body2", "body3",
] as const

export const Scale: Story = {
  render: () => (
    <div className="grid gap-8 text-teal-700">
      {STYLES.map((name) => (
        <p key={name} className={`typography-${name} m-0`}>
          typography-{name} 無障礙新手村
        </p>
      ))}
    </div>
  ),
}

export const WithVariantsAndOverrides: Story = {
  render: () => (
    <div className="grid gap-16 text-teal-700">
      <p data-testid="reference" className="typography-headline4 m-0">參考：headline4</p>
      <div data-testid="arbitrary" className="[&_h1]:typography-headline4">
        <h1 className="m-0">內文裡的 h1 套用 headline4</h1>
      </div>
      <p data-testid="override" className="typography-body1 m-0 font-bold">body1 加 font-bold</p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const reference = getComputedStyle(canvas.getByTestId("reference"))
    const h1 = getComputedStyle(canvas.getByRole("heading", { level: 1 }))
    // Variant form applies the same style as the plain class.
    await expect(h1.fontSize).toBe(reference.fontSize)
    await expect(h1.letterSpacing).toBe(reference.letterSpacing)
    // A single-purpose utility still overrides the text style.
    await expect(getComputedStyle(canvas.getByTestId("override")).fontWeight).toBe("700")
  },
}
