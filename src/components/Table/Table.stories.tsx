import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"
import { Table } from "./Table.js"

/**
 * Table — from Figma「Coseeing」→ 芳名錄 donor list. White rounded panel with a
 * bold header row; semantic `<table>` markup, horizontally scrollable when
 * narrow. See **Components/FilterPills** for the matching sidebar filter.
 */
const meta = {
  title: "Components/Table",
  component: Table,
  parameters: { layout: "padded" },
  args: {
    columns: [
      { key: "date", label: "時間", width: "9.6rem" },
      { key: "donor", label: "捐款人" },
      { key: "amount", label: "金額", width: "9.6rem" },
    ],
    rows: [
      { date: "2025/08/29", donor: "王○明", amount: "1000" },
      { date: "2025/07/20", donor: "李○華", amount: "600" },
      { date: "2025/06/12", donor: "陳○同", amount: "480" },
      { date: "2025/05/03", donor: "林○芳", amount: "1200" },
      { date: "2025/04/18", donor: "張○維", amount: "800" },
    ],
  },
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => (
    <div className="max-w-[80rem]">
      <Table {...args} />
    </div>
  ),
}

/**
 * Narrow screen. With `minWidth` on the columns the table keeps readable
 * column widths and scrolls inside the panel, rather than squeezing every
 * cell down to one word per line. `caption` names the table and its scroll
 * panel, which takes keyboard focus so it can be scrolled without a mouse.
 */
export const NarrowScroll: Story = {
  args: {
    caption: "文章列表",
    columns: [
      { key: "title", label: "文章標題", minWidth: "16rem" },
      { key: "status", label: "狀態", minWidth: "8rem" },
      { key: "updated", label: "更新日期", minWidth: "14rem" },
      { key: "action", label: "動作", minWidth: "8rem" },
    ],
    rows: [
      { title: "什麼是網頁無障礙？", status: "已發佈", updated: "2026-09-28 10:00", action: "管理" },
      { title: "WCAG 2.2 新增了哪些準則", status: "已發佈", updated: "2026-09-27 10:00", action: "管理" },
      { title: "用對 HTML 標籤就成功一半", status: "草稿", updated: "2026-09-26 10:00", action: "管理" },
    ],
  },
  render: (args) => (
    <div className="w-[33.5rem]">
      <Table {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const panel = canvas.getByRole("region", { name: "文章列表" })
    // Columns kept their minimum widths, so the panel scrolls instead.
    await expect(panel.scrollWidth).toBeGreaterThan(panel.clientWidth)
    await expect(canvas.getByRole("table", { name: "文章列表" })).toBeInTheDocument()
    // Keyboard users can reach (and so scroll) the panel. Checked without
    // userEvent.tab(): moving real focus can race other stories' focus checks.
    await expect(panel).toHaveAttribute("tabindex", "0")
    panel.focus()
    await expect(panel).toHaveFocus()
  },
}
