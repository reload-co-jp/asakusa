import { describe, expect, it } from "vitest"
import {
  getGourmetPlacesByArea,
  GOURMET_AREA_MIN_PLACES,
  gourmetAreas,
  guidedFestivals,
} from "./data"
import { getFestivalDates, getNextFestivalDates } from "./festival-dates"
import { getHotelsByTheme, hotelName } from "./hotels"
import { FestivalRule, HOTEL_THEMES } from "./types"

const rule = (slug: string): FestivalRule =>
  guidedFestivals.find(({ guide }) => guide.slug === slug)!.guide.rule!

describe("festival-dates", () => {
  it.each([
    ["sanja-matsuri", 2027, ["2027-05-14/2027-05-16"]],
    ["sumida-river-fireworks", 2026, ["2026-07-25/2026-07-25"]],
    ["samba-carnival", 2026, ["2026-08-29/2026-08-29"]],
    ["hagoita-ichi", 2026, ["2026-12-17/2026-12-19"]],
    ["setsubun", 2025, ["2025-02-02/2025-02-02"]],
    ["setsubun", 2027, ["2027-02-03/2027-02-03"]],
    ["tori-no-ichi", 2025, ["2025-11-12/2025-11-12", "2025-11-24/2025-11-24"]],
    ["tori-no-ichi", 2026, ["2026-11-07/2026-11-07", "2026-11-19/2026-11-19"]],
    [
      "tori-no-ichi",
      2027,
      [
        "2027-11-02/2027-11-02",
        "2027-11-14/2027-11-14",
        "2027-11-26/2027-11-26",
      ],
    ],
  ])("%s %i", (slug, year, expected) => {
    expect(
      getFestivalDates(rule(slug), year).map(({ from, to }) => `${from}/${to}`)
    ).toEqual(expected)
  })

  it("最終日までは今年、終了後は翌年の日程を返す", () => {
    const next = (date: string) =>
      getNextFestivalDates(
        rule("hagoita-ichi"),
        new Date(`${date}T12:00:00+09:00`)
      )[0].from
    expect(next("2026-12-19")).toBe("2026-12-17")
    expect(next("2026-12-20")).toBe("2027-12-17")
  })
})

describe("landing pages", () => {
  it("祭りのslugは重複しない", () => {
    const slugs = guidedFestivals.map(({ guide }) => guide.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it("ホテルの条件別ページは空にならない", () => {
    for (const theme of HOTEL_THEMES)
      expect(getHotelsByTheme(theme).length, theme).toBeGreaterThan(0)
  })

  it("グルメのエリア別ページはしきい値以上の店舗を持つ", () => {
    for (const area of gourmetAreas)
      expect(getGourmetPlacesByArea(area).length).toBeGreaterThanOrEqual(
        GOURMET_AREA_MIN_PLACES
      )
  })

  it("hotelName は全角英数字と末尾の記号を整える", () => {
    const hotel = getHotelsByTheme("tawaramachi").find(({ name }) =>
      name.startsWith("ＬＡＮＧ")
    )!
    expect(hotelName(hotel)).toBe("LANG HOTEL Asakusa")
  })
})
