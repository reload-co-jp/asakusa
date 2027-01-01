import { describe, expect, it } from "vitest"
import { linkPlaces } from "./place-links"

const SENSOJI = '<a href="/place/sensoji/">浅草寺</a>'

describe("linkPlaces", () => {
  it("最初の1回だけ施設ページへリンクする", () => {
    expect(linkPlaces("<p>浅草寺の行事。浅草寺へ</p>", "ja")).toBe(
      `<p>${SENSOJI}の行事。浅草寺へ</p>`
    )
  })

  it("見出し・既存リンク・属性の中は変更しない", () => {
    const html =
      '<h2>浅草寺</h2><a href="https://example.com" title="浅草寺">浅草寺</a>'
    expect(linkPlaces(html, "ja")).toBe(html)
  })

  it("既に施設ページへのリンクがあるスポットは重ねてリンクしない", () => {
    const html = `<p>${SENSOJI}と浅草寺</p>`
    expect(linkPlaces(html, "ja")).toBe(html)
  })

  it("別の場所を指す名称はリンクしない", () => {
    for (const text of [
      "東京スカイツリータウンで",
      "東京スカイツリー駅",
      "新仲見世商店会で",
      "浅草ビューホテル アネックス 六区",
      "台東区雷門2丁目",
      "本所吾妻橋駅",
    ]) {
      expect(linkPlaces(`<p>${text}</p>`, "ja")).toBe(`<p>${text}</p>`)
    }
    expect(linkPlaces("<p>位于东京晴空塔城的店</p>", "zh")).not.toContain("<a")
    expect(linkPlaces("<p>酒店浅草二天门</p>", "zh")).not.toContain("<a")
    expect(linkPlaces("<p>Tokyo Skytree Town</p>", "en")).not.toContain("<a")
    expect(
      linkPlaces("<p>Jugemu Asakusa Hoppy Street Main Store</p>", "en")
    ).not.toContain("<a")
  })

  it("長い名称を優先する", () => {
    expect(linkPlaces("<p>隅田公園そよ風ひろばで</p>", "ja")).toContain(
      "/place/sumida-park-soyokaze/"
    )
    expect(linkPlaces("<p>新仲見世商店街で</p>", "ja")).toContain(
      "/place/shin-nakamise/"
    )
  })

  it("翻訳版は言語別のURLへリンクする", () => {
    expect(linkPlaces("<p>near Senso-ji.</p>", "en")).toContain(
      'near <a href="/en/place/sensoji/">Senso-ji</a>.'
    )
    expect(linkPlaces("<p>将在浅草寺举行</p>", "zh")).toContain(
      '将在<a href="/zh/place/sensoji/">浅草寺</a>举行'
    )
  })

  it("1記事あたり5件まで", () => {
    const html = linkPlaces(
      "<p>浅草寺、浅草神社、宝蔵門、今戸神社、鳥越神社、木馬亭、浅草公会堂</p>",
      "ja"
    )
    expect(html.match(/<a /g)).toHaveLength(5)
  })
})
