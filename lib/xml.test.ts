import { describe, expect, it } from "vitest"
import { escapeXml, rssDate } from "./xml"

describe("escapeXml", () => {
  it("XMLの特殊文字をエスケープする", () => {
    expect(escapeXml(`<a href="x">A&B's</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;A&amp;B&apos;s&lt;/a&gt;"
    )
  })
})

describe("rssDate", () => {
  it("JSTの日付をRFC 822形式にする", () => {
    expect(rssDate("2026-12-13")).toBe("Sat, 12 Dec 2026 15:00:00 GMT")
  })
})
