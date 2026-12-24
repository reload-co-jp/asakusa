import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { ShareButtons } from "./share-buttons"

const url = "https://example.com/content/12/"
const labels = {
  label: "シェア",
  copy: "リンクをコピー",
  copied: "コピーしました",
  copyFailed: "コピーできませんでした",
}
const show = () =>
  render(
    <ShareButtons contentId={12} labels={labels} title="祭り & 市" url={url} />
  )

describe("ShareButtons", () => {
  const gtag = vi.fn()
  const writeText = vi.fn()
  beforeEach(() => {
    gtag.mockReset()
    writeText.mockReset().mockResolvedValue(undefined)
    window.gtag = gtag
    vi.stubGlobal("navigator", { clipboard: { writeText } })
  })
  afterEach(() => {
    cleanup()
    delete window.gtag
    vi.unstubAllGlobals()
  })

  it("URLとタイトルをエンコードして渡す", () => {
    show()
    const href = screen.getByRole("link", { name: "X" }).getAttribute("href")
    const params = new URL(href!).searchParams
    expect(params.get("url")).toBe(url)
    expect(params.get("text")).toBe("祭り & 市")
  })

  it.each([
    ["X", "x"],
    ["Facebook", "facebook"],
    ["LINE", "line"],
  ])("%sのクリックをGAに送信する", (name, method) => {
    show()
    fireEvent.click(screen.getByRole("link", { name }))
    expect(gtag).toHaveBeenCalledExactlyOnceWith("event", "share", {
      method,
      content_type: "article",
      item_id: "12",
    })
  })

  it("リンクをコピーしGAに送信する", async () => {
    show()
    fireEvent.click(screen.getByRole("button", { name: labels.copy }))
    expect(await screen.findByText(labels.copied)).toBeInTheDocument()
    expect(writeText).toHaveBeenCalledWith(url)
    expect(gtag).toHaveBeenCalledExactlyOnceWith(
      "event",
      "share",
      expect.objectContaining({ method: "copy_link" })
    )
  })

  it("コピー失敗時・gtag未定義時もエラーにならない", async () => {
    delete window.gtag
    writeText.mockRejectedValue(new Error("denied"))
    show()
    fireEvent.click(screen.getByRole("button", { name: labels.copy }))
    expect(await screen.findByText(labels.copyFailed)).toBeInTheDocument()
  })
})
