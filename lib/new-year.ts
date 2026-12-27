import { contents, isEnded } from "./data"
import { Content } from "./types"

// 年末年始特集(/new-year/)の掲載記事。編集部が選んだ記事IDをセクション別に並べる。
// 毎年12月に season と各セクションの ids を差し替える。
export const NEW_YEAR_SEASON = { from: "2026-12-26", to: "2027-01-15" }

// 見出し用の年表記(例: 2026-2027)
export const NEW_YEAR_YEARS = `${NEW_YEAR_SEASON.from.slice(0, 4)}-${NEW_YEAR_SEASON.to.slice(0, 4)}`

export const NEW_YEAR_SECTIONS = [
  // 大晦日・年越し
  { key: "eve", ids: [26, 991, 817, 678, 673, 886] },
  // 初詣・正月行事
  { key: "hatsumode", ids: [751, 656, 992, 998, 979, 723, 724] },
  // お正月イベント
  { key: "events", ids: [460, 721, 889, 890, 1017, 946, 924] },
  // 寄席・新春公演
  { key: "stage", ids: [639, 590, 781, 850, 851, 323, 947] },
  // 年末年始の体験・ワークショップ
  { key: "workshop", ids: [778, 779, 816, 752] },
  // 初売り・福袋・お年賀
  { key: "shopping", ids: [1016, 945, 1011, 1020, 943, 847] },
  // 年末年始の営業時間・交通
  { key: "info", ids: [1015, 1012, 809] },
] as const

export type NewYearSectionKey = (typeof NEW_YEAR_SECTIONS)[number]["key"]

// 終了した記事を除き開始日順に並べる。掲載記事のないセクションは除く
export const getNewYearSections = (
  now = new Date()
): { key: NewYearSectionKey; contents: Content[] }[] =>
  NEW_YEAR_SECTIONS.map(({ key, ids }) => ({
    key,
    contents: contents
      .filter(
        (content) =>
          (ids as readonly number[]).includes(content.id) &&
          !isEnded(content, now)
      )
      .sort((a, b) => (a.start_at ?? "").localeCompare(b.start_at ?? "")),
  })).filter((section) => section.contents.length > 0)

// トップページ用: 各セクションの先頭記事を1件ずつ
export const getNewYearPicks = (now = new Date(), limit = 7): Content[] =>
  getNewYearSections(now)
    .map((section) => section.contents[0])
    .slice(0, limit)
