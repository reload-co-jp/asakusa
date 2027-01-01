import { render } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { contents, places } from "@/lib/data"
import { Media } from "./content"

// next/root-params はNext.jsのコンパイラが置換するため、テストでは直接読み込めない
vi.mock("next/root-params", () => ({ locale: async () => undefined }))

describe("Media", () => {
  it("記事・スポットとも画像がなければplaceholderを表示", () => {
    const place = places.find((p) => p.image_url === null)!
    const content = { ...contents[0], image_url: null, place_id: place.id }
    const { container } = render(
      <Media content={content} locale="ja" sizes="100vw" />
    )
    expect(container.querySelector(".placeholder")).not.toBeNull()
    expect(container.querySelector("img")).toBeNull()
  })

  it("出典の明記が必要なスポット写真は記事カードに使わない", () => {
    const place = places.find((p) => p.image_url)!
    place.image_credit = {
      author: "撮影者",
      url: "https://example.com/photo",
      license: "CC BY 4.0",
      license_url: "https://creativecommons.org/licenses/by/4.0/",
    }
    const content = { ...contents[0], image_url: null, place_id: place.id }
    const { container } = render(
      <Media content={content} locale="ja" sizes="100vw" />
    )
    expect(container.querySelector(".placeholder")).not.toBeNull()
    expect(container.querySelector("img")).toBeNull()
  })
})
