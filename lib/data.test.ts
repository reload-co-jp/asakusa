import { describe, expect, it } from "vitest"
import {
  contents,
  FEATURED_PLACE_IDS,
  getAlternativeEvents,
  getArchiveMonths,
  ARCHIVE_MIN_EVENTS,
  getContentsByCategory,
  getEventsInPeriod,
  getUpcomingDaysEvents,
  getMonthEvents,
  getPlaceContents,
  getRelatedContents,
  isEnded,
  getLatestContents,
  getOngoingContentsByCategory,
  getPlace,
  getNextFestivalEvent,
  getThemeEvents,
  places,
  getNearbyGourmet,
  getNearbySpots,
  getSimilarPlaces,
  COURSE_IDS,
  getCoursesByPlace,
} from "./data"

describe("data", () => {
  it("places / contents が読み込まれる", () => {
    expect(places.length).toBeGreaterThan(0)
    expect(contents.length).toBeGreaterThan(0)
  })

  it("トップページの主要スポットはすべて存在する", () => {
    for (const id of FEATURED_PLACE_IDS) expect(getPlace(id), id).toBeDefined()
  })

  it("getThemeEvents はタグ付きの終了していないイベントのみ返す", () => {
    const now = new Date("2026-10-17T12:00:00+09:00")
    const events = getThemeEvents("free", now)
    expect(
      events.every(
        (content) => (content.end_at ?? content.start_at)! >= "2026-10-17"
      )
    ).toBe(true)
  })

  it("getNextFestivalEvent はキーワードを含む開催予定記事を返す", () => {
    const now = new Date("2026-10-17T12:00:00+09:00")
    const festival = { keyword: "羽子板市" } as Parameters<
      typeof getNextFestivalEvent
    >[0]
    expect(getNextFestivalEvent(festival, now)?.title).toContain("羽子板市")
    expect(
      getNextFestivalEvent({ ...festival, keyword: "存在しない" }, now)
    ).toBeUndefined()
  })

  it("getPlace はIDで取得できる", () => {
    expect(getPlace("sensoji")?.name).toBe("浅草寺")
    expect(getPlace("unknown")).toBeUndefined()
  })

  it("getLatestContents は公開日降順", () => {
    const latest = getLatestContents()
    for (let i = 1; i < latest.length; i++) {
      expect(latest[i - 1].published_at >= latest[i].published_at).toBe(true)
    }
  })

  it("getContentsByCategory は該当カテゴリのみ返す", () => {
    const sales = getContentsByCategory("sale")
    expect(sales.length).toBeGreaterThan(0)
    expect(sales.every((content) => content.category === "sale")).toBe(true)
  })

  it("getEventsInPeriod は期間重複イベントを返す", () => {
    const events = getEventsInPeriod("2026-09-05", "2026-09-05")
    expect(events.some((event) => event.id === 3)).toBe(true)
    expect(events.some((event) => event.id === 4)).toBe(false)
  })

  it("getEventsInPeriod は開始が近い順(開催中は開始が新しい順で先頭)", () => {
    const from = "2026-09-05"
    const key = (start: string) => (start > from ? start : from)
    const starts = getEventsInPeriod(from, "2026-12-31").map(
      (event) => event.start_at ?? ""
    )
    for (let i = 1; i < starts.length; i++) {
      const [a, b] = [starts[i - 1], starts[i]]
      expect(key(a) < key(b) || (key(a) === key(b) && a >= b)).toBe(true)
    }
  })

  it("getUpcomingDaysEvents は今日〜明後日の期間と重複するイベントを返す", () => {
    const now = new Date("2026-09-03T12:00:00+09:00")
    const expected = getEventsInPeriod("2026-09-03", "2026-09-05")
    expect(getUpcomingDaysEvents(now)).toEqual(expected)
  })

  it("getOngoingContentsByCategory は開催中のみ返す", () => {
    const ongoing = getOngoingContentsByCategory(
      "sale",
      new Date("2026-09-05T12:00:00+09:00")
    )
    expect(ongoing.map((content) => content.id)).toContain(3)
  })

  it("getPlaceContents は開催中・今後・その他に重複なく分類", () => {
    const now = new Date("2026-09-25T12:00:00+09:00")
    const { ongoing, upcoming, others } = getPlaceContents("sensoji", now)
    const ids = [...ongoing, ...upcoming, ...others].map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.length).toBe(
      contents.filter((c) => c.place_id === "sensoji").length
    )
    expect(upcoming.every((c) => (c.start_at ?? "") > "2026-09-25")).toBe(true)
  })

  it("getRelatedContents は自分を含まず上限以内", () => {
    const target = contents.find((c) => c.place_id === "sensoji")!
    const related = getRelatedContents(
      target,
      6,
      new Date("2026-10-17T12:00:00+09:00")
    )
    expect(related.length).toBeLessThanOrEqual(6)
    expect(related.some((c) => c.id === target.id)).toBe(false)
    expect(related[0]?.place_id).toBe("sensoji")
  })

  it("getRelatedContents は終了したイベントを後ろに回す", () => {
    const now = new Date("2026-12-20T12:00:00+09:00")
    for (const target of contents) {
      const ended = getRelatedContents(target, 6, now).map((content) =>
        isEnded(content, now)
      )
      expect(ended).toEqual([...ended].sort((a, b) => Number(a) - Number(b)))
    }
  })

  it("getAlternativeEvents は終了していないイベントを同じ施設優先で返す", () => {
    const now = new Date("2026-12-20T12:00:00+09:00")
    const target = contents.find(
      (content) => content.place_id === "hanagekijo" && isEnded(content, now)
    )!
    const events = getAlternativeEvents(target, now)
    expect(events[0].place_id).toBe("hanagekijo")
    expect(events.some((content) => isEnded(content, now))).toBe(false)
    expect(events.some((content) => content.id === target.id)).toBe(false)
  })

  it("getSimilarPlaces は同じ種別・ジャンルのみ12件までで、周辺の施設と重複しない", () => {
    for (const place of places) {
      const similar = getSimilarPlaces(place)
      const { latitude, longitude } = place
      const nearby =
        latitude != null && longitude != null
          ? [
              ...getNearbySpots(latitude, longitude, place.id),
              ...getNearbyGourmet(latitude, longitude, 8, place.id),
            ].map(({ id }) => id)
          : []
      expect(similar.length).toBeLessThanOrEqual(12)
      for (const other of similar) {
        expect(other.id).not.toBe(place.id)
        expect(nearby).not.toContain(other.id)
        expect(other.genre).toBe(place.genre)
        if (!place.genre) expect(other.type).toBe(place.type)
      }
    }
  })

  it("モデルコースは本文でリンクした施設から引ける", () => {
    const placeIds = new Set(places.map((place) => place.id))
    for (const id of COURSE_IDS) {
      const course = contents.find((content) => content.id === id)!
      const linked = [...course.body.matchAll(/\]\(\/place\/([\w-]+)\)/g)]
      expect(linked.length).toBeGreaterThan(0)
      for (const [, placeId] of linked) {
        expect(placeIds.has(placeId), placeId).toBe(true)
        expect(getCoursesByPlace(placeId)).toContain(course)
      }
    }
    expect(getCoursesByPlace("rox")).toEqual([])
  })

  it("getArchiveMonths はしきい値以上の月のみ", () => {
    for (const { year, month } of getArchiveMonths()) {
      expect(getMonthEvents(year, month).length).toBeGreaterThanOrEqual(
        ARCHIVE_MIN_EVENTS
      )
    }
  })
})

describe("new-year", () => {
  it("年末年始特集の記事IDはすべて存在する", async () => {
    const { NEW_YEAR_SECTIONS } = await import("./new-year")
    const ids = new Set(contents.map((content) => content.id))
    for (const section of NEW_YEAR_SECTIONS)
      for (const id of section.ids) expect(ids.has(id), `id ${id}`).toBe(true)
  })

  it("getNewYearSections は終了した記事を除く", async () => {
    const { getNewYearSections } = await import("./new-year")
    const now = new Date("2027-01-02T12:00:00+09:00")
    const sections = getNewYearSections(now)
    expect(sections.length).toBeGreaterThan(0)
    for (const section of sections)
      for (const content of section.contents)
        expect((content.end_at ?? content.start_at)! >= "2027-01-02").toBe(true)
  })
})
