import { addDays, daysBetween, jstDateString, Period, weekday } from "./date"
import type { FestivalRule } from "./types"

const ymd = (year: number, month: number, day: number): string =>
  new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10)

// 酉の日の基準日(12日周期)
const TORI_BASE = "2026-11-07"

// 例年の決まり方から求めたその年の開催日。公式発表ではないため、表示時は「見込み」と明記する
export const getFestivalDates = (
  rule: FestivalRule,
  year: number
): Period[] => {
  switch (rule.type) {
    case "fixed": {
      const from = ymd(year, rule.month, rule.day)
      return [{ from, to: addDays(from, rule.days - 1) }]
    }
    case "weekday": {
      const first = ymd(year, rule.month, 1)
      const offset = (rule.weekday - weekday(first) + 7) % 7
      let day = addDays(first, offset + (Math.max(rule.nth, 1) - 1) * 7)
      if (rule.nth === -1)
        while (addDays(day, 7) < ymd(year, rule.month + 1, 1))
          day = addDays(day, 7)
      return [
        { from: addDays(day, -rule.before), to: addDays(day, rule.after) },
      ]
    }
    case "tori": {
      const first = ymd(year, 11, 1)
      const offset = ((daysBetween(first, TORI_BASE) % 12) + 12) % 12
      const dates: Period[] = []
      for (
        let day = addDays(first, offset);
        day <= ymd(year, 11, 30);
        day = addDays(day, 12)
      )
        dates.push({ from: day, to: day })
      return dates
    }
    case "setsubun": {
      // 立春の前日。2025年以降2050年代までは、4で割って1余る年が2月2日、ほかは2月3日
      const day = ymd(year, 2, year % 4 === 1 ? 2 : 3)
      return [{ from: day, to: day }]
    }
  }
}

// 今年分がすべて終わっていれば翌年分を返す
export const getNextFestivalDates = (
  rule: FestivalRule,
  now = new Date()
): Period[] => {
  const today = jstDateString(now)
  const year = Number(today.slice(0, 4))
  const dates = getFestivalDates(rule, year)
  return dates.some(({ to }) => to >= today)
    ? dates
    : getFestivalDates(rule, year + 1)
}
