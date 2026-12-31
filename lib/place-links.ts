import { localizePlace, places } from "./data"
import { localePath, type Locale } from "./i18n-config"
import type { Place } from "./types"

// 1記事あたりの自動リンク数の上限。リンクだらけの本文にしない
const MAX_LINKS = 5

// 同名の町名・人名・乗船場などが多く、橋を指すとは限らないため対象外
const AMBIGUOUS_IDS = ["azumabashi", "yanagibashi"]

// 直後に続くと別の施設・駅・路線などを指す語
const OTHER_PLACE_SUFFIX =
  /^[®\s]*(タウン|ライン|駅|城|街|站|线|アネックス|そよ|和风|微风|码头|售票|商店会|Annex|Main Store|Town|Station|Line|Soyokaze|Eastyard|Rokku)/i

// 直前に続くと別の施設を指す語(新仲見世商店街、花畑の大鷲神社など)
const OTHER_PLACE_PREFIX = /(新|大|本所|Hanahata )$/

// 漢字・カタカナ・英数字が隣接する場合は、より長い別の名称の一部とみなす
const WORD_BEFORE = /[\p{sc=Han}\p{sc=Katakana}ーA-Za-z0-9-]$/u
const WORD_AFTER = /^[\p{sc=Han}\p{sc=Katakana}ーA-Za-z0-9-]/u
// 中国語は分かち書きがなく漢字が隣接するため、英数字のみ境界として扱う
const LATIN_BEFORE = /[A-Za-z0-9-]$/
const LATIN_AFTER = /^[A-Za-z0-9-]/

// 「雷門」は町名・店名にも多く使われるため、門を指すと分かる並びに限る
const isKaminarimonGate = (before: string, after: string): boolean =>
  !/(浅草|桥|橋)[、・]?$/.test(before) && /^[・、，,和やかまとをの]/.test(after)

// 「雷門（風雷神門）」→「雷門」
const shortName = (name: string): string =>
  name.replace(/\s*[（(][^（()）]*[)）]$/, "")

type Target = { pattern: RegExp; ids: Map<string, string> }

const targets = new Map<Locale, Target>()

const getTarget = (locale: Locale): Target => {
  const cached = targets.get(locale)
  if (cached) return cached
  // 店名は一般名詞と重なりやすいため、観光系のスポットのみ
  const linkable = places.filter(
    (place: Place) =>
      !place.genre &&
      place.type !== "store" &&
      place.type !== "restaurant" &&
      !AMBIGUOUS_IDS.includes(place.id)
  )
  const ids = new Map(
    linkable.map((place) => [
      shortName(localizePlace(place, locale).name),
      place.id,
    ])
  )
  // 「隅田公園そよ風ひろば」を「隅田公園」より優先するため長い順
  const names = [...ids.keys()]
    .sort((a, b) => b.length - a.length)
    .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  const target = { ids, pattern: new RegExp(names.join("|"), "g") }
  targets.set(locale, target)
  return target
}

const isPlaceMention = (
  id: string,
  before: string,
  after: string,
  locale: Locale
): boolean => {
  if (OTHER_PLACE_PREFIX.test(before) || OTHER_PLACE_SUFFIX.test(after)) {
    return false
  }
  if (id === "kaminarimon" && locale !== "en") {
    return isKaminarimonGate(before, after)
  }
  // 「浅草二天门」はホテル名・乗船場名
  if (id === "nitenmon" && /浅草$/.test(before)) return false
  return locale === "zh"
    ? !LATIN_BEFORE.test(before) && !LATIN_AFTER.test(after)
    : !WORD_BEFORE.test(before) && !WORD_AFTER.test(after)
}

// サニタイズ済みの本文HTMLで、各スポット名の最初の1回を施設ページへリンクする。
// 見出しと既存リンクの中は対象外
export const linkPlaces = (html: string, locale: Locale): string => {
  const { ids, pattern } = getTarget(locale)
  const linked = new Set(
    [...html.matchAll(/\/place\/([\w-]+)\//g)].map((match) => match[1])
  )
  let count = 0
  let skipDepth = 0
  return html
    .split(/(<(?:"[^"]*"|[^">])*>)/)
    .map((part) => {
      if (part.startsWith("<")) {
        const tag = /^<(\/?)(a|h[1-6]|code|pre)\b/i.exec(part)
        if (tag) skipDepth += tag[1] ? -1 : 1
        return part
      }
      if (skipDepth > 0) return part
      return part.replace(pattern, (name: string, offset: number) => {
        const id = ids.get(name)
        if (
          !id ||
          count >= MAX_LINKS ||
          linked.has(id) ||
          !isPlaceMention(
            id,
            part.slice(0, offset),
            part.slice(offset + name.length),
            locale
          )
        ) {
          return name
        }
        linked.add(id)
        count += 1
        return `<a href="${localePath(locale, `/place/${id}/`)}">${name}</a>`
      })
    })
    .join("")
}
