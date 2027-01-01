import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { LinkTracker } from "./link-tracker"

describe("LinkTracker", () => {
  const gtag = vi.fn()
  // jsdomは画面遷移に対応していないため、遷移だけ止める
  const stop = (event: Event) => event.preventDefault()
  beforeEach(() => {
    gtag.mockReset()
    window.gtag = gtag
    window.addEventListener("click", stop)
    render(
      <div>
        <LinkTracker />
        <div data-track="related">
          <a href="/content/12/">
            <span>関連記事</span>
          </a>
          <a href="https://example.com/">外部</a>
        </div>
        <a href="/place/">枠なし</a>
      </div>
    )
  })
  afterEach(() => {
    cleanup()
    window.removeEventListener("click", stop)
    delete window.gtag
  })

  it("内部リンクのクリックを枠の名前付きで送る", () => {
    fireEvent.click(screen.getByText("関連記事"))
    expect(gtag).toHaveBeenCalledExactlyOnceWith(
      "event",
      "internal_link_click",
      { link_area: "related", link_url: "/content/12/" }
    )
  })

  it("中クリックは送り、右クリックは送らない", () => {
    const link = screen.getByText("関連記事")
    fireEvent(link, new MouseEvent("auxclick", { bubbles: true, button: 2 }))
    expect(gtag).not.toHaveBeenCalled()
    fireEvent(link, new MouseEvent("auxclick", { bubbles: true, button: 1 }))
    expect(gtag).toHaveBeenCalledOnce()
  })

  it("外部リンクと枠のないリンクは送らない", () => {
    fireEvent.click(screen.getByText("外部"))
    fireEvent.click(screen.getByText("枠なし"))
    expect(gtag).not.toHaveBeenCalled()
  })
})
