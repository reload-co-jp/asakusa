import placesJson from "@/data/places.json"
import contentsJson from "@/data/contents.json"
import festivalsJson from "@/data/festivals.json"
import hotelsJson from "@/data/hotels.json"
import sourcesJson from "@/data/sources.json"
import enJson from "@/data/translations/en.json"
import zhJson from "@/data/translations/zh.json"
import {
  jstDateString,
  Period,
  thisWeekPeriod,
  todayPeriod,
  upcomingDaysPeriod,
  weekendPeriod,
} from "./date"
import { distanceMeters } from "./distance"
import type { Locale } from "./i18n-config"
import { GOURMET_AREAS, GOURMET_GENRES, PLACE_TYPES } from "./types"
import type {
  Area,
  Category,
  Content,
  Festival,
  FestivalGuide,
  GourmetArea,
  GourmetGenre,
  Hotel,
  Place,
  PlaceType,
  Source,
  Theme,
} from "./types"

export const places = placesJson as Place[]
export const contents = contentsJson as Content[]
export const sources = sourcesJson as Source[]
export const festivals = festivalsJson as Festival[]
export const hotels = hotelsJson as Hotel[]

export const getNearbyHotels = (
  latitude: number,
  longitude: number,
  limit = 3
): Hotel[] => {
  const origin = { latitude, longitude }
  return [...hotels]
    .sort((a, b) => distanceMeters(origin, a) - distanceMeters(origin, b))
    .slice(0, limit)
}

// 位置情報のない施設は距離を比べられないため除く
const sortByDistance = (
  items: Place[],
  latitude: number,
  longitude: number
): Place[] => {
  const origin = { latitude, longitude }
  return items
    .flatMap((place) =>
      place.latitude == null || place.longitude == null
        ? []
        : [
            {
              place,
              distance: distanceMeters(origin, {
                latitude: place.latitude,
                longitude: place.longitude,
              }),
            },
          ]
    )
    .sort((a, b) => a.distance - b.distance)
    .map(({ place }) => place)
}

export const getNearbyGourmet = (
  latitude: number,
  longitude: number,
  limit = 6,
  excludeId?: string
): Place[] =>
  sortByDistance(
    places.filter((place) => place.genre && place.id !== excludeId),
    latitude,
    longitude
  ).slice(0, limit)

// 飲食・物販店以外の近くのスポット
export const getNearbySpots = (
  latitude: number,
  longitude: number,
  excludeId?: string,
  limit = 8
): Place[] =>
  sortByDistance(
    places.filter(
      (place) =>
        !place.genre && place.type !== "store" && place.id !== excludeId
    ),
    latitude,
    longitude
  ).slice(0, limit)

// 同じ種別(グルメは同じジャンル)の施設を近い順に返す。周辺スポット・周辺グルメに出ているものは除く
export const getSimilarPlaces = (place: Place, limit = 12): Place[] => {
  const { latitude, longitude } = place
  const hasLocation = latitude != null && longitude != null
  const nearby = hasLocation
    ? [
        ...getNearbySpots(latitude, longitude, place.id),
        ...getNearbyGourmet(latitude, longitude, 8, place.id),
      ]
    : []
  const shown = new Set([place, ...nearby].map(({ id }) => id))
  return sortByDistance(
    places.filter(
      (other) =>
        !shown.has(other.id) &&
        (place.genre
          ? other.genre === place.genre
          : !other.genre && other.type === place.type)
    ),
    // 緯度経度未設定の施設は雷門基準
    latitude ?? 35.7111,
    longitude ?? 139.7963
  ).slice(0, limit)
}

export const getGourmetPlacesByArea = (area: GourmetArea): Place[] =>
  places.filter((place) => place.genre && place.area === GOURMET_AREAS[area])

// 薄いページを作らないため、掲載店舗数がしきい値以上のエリアのみ
export const GOURMET_AREA_MIN_PLACES = 5

export const gourmetAreas = (
  Object.keys(GOURMET_AREAS) as GourmetArea[]
).filter(
  (area) => getGourmetPlacesByArea(area).length >= GOURMET_AREA_MIN_PLACES
)

export const getGourmetPlaces = (genre: GourmetGenre): Place[] =>
  places.filter((place) => place.genre === genre)

export const getPlacesByType = (type: PlaceType): Place[] =>
  places.filter((place) => place.type === type)

// 飲食店をグルメジャンル別に分けたもの(掲載のあるジャンルのみ)
export const getRestaurantsByGenre = (): [GourmetGenre, Place[]][] =>
  (Object.keys(GOURMET_GENRES) as GourmetGenre[])
    .map((genre): [GourmetGenre, Place[]] => [
      genre,
      getGourmetPlaces(genre).filter((place) => place.type === "restaurant"),
    ])
    .filter(([, items]) => items.length > 0)

// 掲載のある施設種別のみ(空ページを作らない)
export const placeTypes = (Object.keys(PLACE_TYPES) as PlaceType[]).filter(
  (type) => getPlacesByType(type).length > 0
)

type Translation = {
  contents: Record<string, Pick<Content, "title" | "summary" | "body">>
  places: Record<
    string,
    Pick<Place, "name" | "description" | "address" | "opening_hours" | "area">
  >
}

const translations: Record<Exclude<Locale, "ja">, Translation> = {
  en: enJson as Translation,
  zh: zhJson as Translation,
}

// 未翻訳は日本語のまま返す
export const isTranslated = (content: Content, locale: Locale): boolean =>
  locale === "ja" || String(content.id) in translations[locale].contents

export const localizeContent = (content: Content, locale: Locale): Content =>
  locale === "ja"
    ? content
    : { ...content, ...translations[locale].contents[String(content.id)] }

export const localizePlace = (place: Place, locale: Locale): Place =>
  locale === "ja"
    ? place
    : { ...place, ...translations[locale].places[place.id] }

export const getPlace = (id: string): Place | undefined =>
  places.find((place) => place.id === id)

export const getContent = (id: number): Content | undefined =>
  contents.find((content) => content.id === id)

export const getSource = (id: string): Source | undefined =>
  sources.find((source) => source.id === id)

// トップページに載せる主要スポット(定番の観光地と、記事の多い会場)。残りは/place/で見せる
export const FEATURED_PLACE_IDS = [
  "sensoji",
  "kaminarimon",
  "nakamise",
  "asakusajinja",
  "hanayashiki",
  "tokyo-skytree",
  "kappabashi",
  "koukaidou",
  "engei-hall",
  "toyokan",
  "rox",
  "matsuya-asakusa",
]

export const featuredPlaces = FEATURED_PLACE_IDS.map(getPlace).filter(
  (place) => place !== undefined
)

const sortByLatest = (items: Content[]): Content[] =>
  [...items].sort((a, b) => b.published_at.localeCompare(a.published_at))

export const getLatestContents = (limit?: number): Content[] => {
  const sorted = sortByLatest(contents)
  return limit ? sorted.slice(0, limit) : sorted
}

export const getContentsByCategory = (category: Category): Content[] =>
  sortByLatest(contents.filter((content) => content.category === category))

export const getContentsByArea = (area: Area): Content[] =>
  sortByLatest(contents.filter((content) => content.area === area))

export const getContentsByPlace = (placeId: string): Content[] =>
  sortByLatest(contents.filter((content) => content.place_id === placeId))

const isInPeriod = (content: Content, from: string, to: string): boolean => {
  if (!content.start_at) return false
  const start = content.start_at
  const end = content.end_at ?? content.start_at
  return start <= to && end >= from
}

const sortByStart = (items: Content[]): Content[] =>
  [...items].sort((a, b) => (a.start_at ?? "").localeCompare(b.start_at ?? ""))

// 開始が近い順。期間開始前から開催中のものは期間開始日扱いで先頭、その中は開始が新しい順
const sortBySoonest = (items: Content[], from: string): Content[] => {
  const key = (content: Content) =>
    (content.start_at ?? "") > from ? (content.start_at ?? "") : from
  return [...items].sort(
    (a, b) =>
      key(a).localeCompare(key(b)) ||
      (b.start_at ?? "").localeCompare(a.start_at ?? "")
  )
}

export const getEventsInPeriod = (from: string, to: string): Content[] =>
  sortBySoonest(
    contents.filter(
      (content) => content.type === "event" && isInPeriod(content, from, to)
    ),
    from
  )

const eventsIn = ({ from, to }: Period): Content[] =>
  getEventsInPeriod(from, to)

export const getTodayEvents = (now = new Date()): Content[] =>
  eventsIn(todayPeriod(now))

// 開催中または明日・明後日に開催のイベント
export const getUpcomingDaysEvents = (now = new Date()): Content[] =>
  eventsIn(upcomingDaysPeriod(now))

export const getThisWeekEvents = (now = new Date()): Content[] =>
  eventsIn(thisWeekPeriod(now))

export const getWeekendEvents = (now = new Date()): Content[] =>
  eventsIn(weekendPeriod(now))

// 今日以降に終了していない(開催中・開催予定の)イベント
export const getUpcomingEvents = (now = new Date()): Content[] =>
  eventsIn({ from: jstDateString(now), to: "9999-12-31" })

// 祭りカレンダーの「次回」。keywordをタイトルに含む直近の開催予定記事
export const getNextFestivalEvent = (
  festival: Festival,
  now = new Date()
): Content | undefined => {
  const events = getUpcomingEvents(now).filter((content) =>
    content.title.includes(festival.keyword)
  )
  // 祭りに便乗した関連イベントより、祭り本体の記事を優先する
  return events.find((content) => content.category === "festival") ?? events[0]
}

// 個別ページのある行事
export const guidedFestivals = festivals.filter(
  (festival): festival is Festival & { guide: FestivalGuide } =>
    festival.guide !== undefined
)

export const getFestivalContents = (festival: Festival): Content[] =>
  sortByLatest(
    contents.filter((content) => content.title.includes(festival.keyword))
  )

// 開催中・開催予定のイベントのうちテーマに該当するもの
export const getThemeEvents = (theme: Theme, now = new Date()): Content[] =>
  getUpcomingEvents(now).filter((content) => content.tags?.includes(theme))

export const getOngoingContentsByCategory = (
  category: Category,
  now = new Date()
): Content[] => {
  const date = jstDateString(now)
  return contents
    .filter(
      (content) =>
        content.category === category && isInPeriod(content, date, date)
    )
    .sort((a, b) => (a.end_at ?? "").localeCompare(b.end_at ?? ""))
}

export const isEnded = (content: Content, now = new Date()): boolean => {
  const end = content.end_at ?? content.start_at
  return end !== null && end < jstDateString(now)
}

// 施設ページ用: 開催中・今後・終了/ニュースに分類
export const getPlaceContents = (placeId: string, now = new Date()) => {
  const today = jstDateString(now)
  const items = contents.filter((content) => content.place_id === placeId)
  const events = items.filter((content) => content.start_at)
  return {
    ongoing: sortByStart(
      events.filter((content) => isInPeriod(content, today, today))
    ),
    upcoming: sortByStart(
      events.filter((content) => (content.start_at ?? "") > today)
    ),
    others: sortByLatest(
      items.filter((content) => !content.start_at || isEnded(content, now))
    ),
  }
}

// モデルコースの記事。本文でリンクしている施設のページから案内する
export const COURSE_IDS = [1062, 1063, 1064]

export const getCoursesByPlace = (placeId: string): Content[] =>
  contents.filter(
    (content) =>
      COURSE_IDS.includes(content.id) &&
      content.body.includes(`](/place/${placeId})`)
  )

export const getCategoryCount = (category: Category): number =>
  contents.filter((content) => content.category === category).length

// 記事詳細の関連コンテンツ。終了したイベントは後ろに回し、
// 同じ施設 > 同じカテゴリ > 開催時期が近い の順でスコアリング
export const getRelatedContents = (
  target: Content,
  limit = 6,
  now = new Date()
): Content[] => {
  const today = jstDateString(now)
  // 開催中のイベントと、終了した記事から見た開催時期は「今日」を基準にする
  const targetDate =
    target.start_at && target.start_at < today ? today : target.start_at
  const dayDistance = (content: Content): number => {
    if (!content.start_at || !targetDate) return Infinity
    const start =
      content.start_at < today && !isEnded(content, now)
        ? today
        : content.start_at
    return Math.abs((Date.parse(start) - Date.parse(targetDate)) / 86400000)
  }
  const score = (content: Content): number => {
    let value = 0
    if (target.place_id && content.place_id === target.place_id) value += 4
    if (content.category === target.category) value += 2
    if (dayDistance(content) <= 14) value += 1
    return value
  }
  return contents
    .filter((content) => content.id !== target.id)
    .map((content) => ({
      content,
      ended: isEnded(content, now),
      score: score(content),
    }))
    .filter(({ score }) => score >= 2)
    .sort(
      (a, b) =>
        Number(a.ended) - Number(b.ended) ||
        b.score - a.score ||
        // 日付のない記事同士は Infinity の差が NaN になり、公開日順に進む
        dayDistance(a.content) - dayDistance(b.content) ||
        b.content.published_at.localeCompare(a.content.published_at)
    )
    .slice(0, limit)
    .map(({ content }) => content)
}

// 終了したイベントの代わりに案内する開催中・開催予定のイベント。
// 同じ施設 > 同じカテゴリ > 同じエリア の順で、同順位は開催が近い順
export const getAlternativeEvents = (
  target: Content,
  now = new Date()
): Content[] => {
  const score = (content: Content): number =>
    (target.place_id && content.place_id === target.place_id ? 4 : 0) +
    (content.category === target.category ? 2 : 0) +
    (content.area === target.area ? 1 : 0)
  // getUpcomingEvents は開催が近い順で、sort は同順位の並びを保つ
  return getUpcomingEvents(now)
    .filter((content) => content.id !== target.id)
    .sort((a, b) => score(b) - score(a))
}

// 月別アーカイブ。薄いページを作らないためイベント数がしきい値以上の月のみ
export const ARCHIVE_MIN_EVENTS = 10

const monthEnd = (year: string, month: string): string =>
  new Date(Date.UTC(Number(year), Number(month), 0)).toISOString().slice(0, 10)

export const getMonthEvents = (year: string, month: string): Content[] =>
  getEventsInPeriod(`${year}-${month}-01`, monthEnd(year, month))

export const getArchiveMonths = (): { year: string; month: string }[] => {
  const months = new Set<string>()
  for (const content of contents) {
    if (content.type !== "event" || !content.start_at) continue
    const end = content.end_at ?? content.start_at
    let cursor = `${content.start_at.slice(0, 7)}-01`
    while (cursor <= end) {
      months.add(cursor.slice(0, 7))
      const [year, month] = cursor.split("-").map(Number)
      cursor = new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 10)
    }
  }
  return [...months]
    .sort()
    .map((key) => {
      const [year, month] = key.split("-")
      return { year, month }
    })
    .filter(
      ({ year, month }) =>
        getMonthEvents(year, month).length >= ARCHIVE_MIN_EVENTS
    )
}
