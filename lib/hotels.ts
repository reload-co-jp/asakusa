import { hotels } from "./data"
import { distanceMeters } from "./distance"
import type { Hotel, HotelTheme } from "./types"

export const KAMINARIMON = { latitude: 35.7111, longitude: 139.7963 }
const SENSOJI = { latitude: 35.714765, longitude: 139.796655 }

// 「安い」とみなす最低料金の上限(円)
export const CHEAP_MAX = 7000
// 「高評価」とみなすレビュー平均の下限
export const HIGH_RATED_MIN = 4.5
export const NEAR_METERS = 300

const byRating = (a: Hotel, b: Hotel): number =>
  (b.review_average ?? 0) - (a.review_average ?? 0)

const byDistance =
  (origin: { latitude: number; longitude: number }) =>
  (a: Hotel, b: Hotel): number =>
    distanceMeters(origin, a) - distanceMeters(origin, b)

const nearby = (origin: { latitude: number; longitude: number }): Hotel[] =>
  hotels
    .filter((hotel) => distanceMeters(origin, hotel) <= NEAR_METERS)
    .sort(byDistance(origin))

export const getAllHotels = (): Hotel[] => [...hotels].sort(byRating)

export const getHotelsByTheme = (theme: HotelTheme): Hotel[] => {
  switch (theme) {
    case "cheap":
      return hotels
        .filter((hotel) => hotel.min_charge && hotel.min_charge <= CHEAP_MAX)
        .sort((a, b) => a.min_charge! - b.min_charge!)
    case "high-rated":
      return hotels
        .filter((hotel) => (hotel.review_average ?? 0) >= HIGH_RATED_MIN)
        .sort(byRating)
    case "ryokan":
      return hotels
        .filter((hotel) => hotel.name.includes("旅館"))
        .sort(byRating)
    case "kaminarimon":
      return nearby(KAMINARIMON)
    case "sensoji":
      return nearby(SENSOJI)
    case "tawaramachi":
      return hotels
        .filter((hotel) => hotel.nearest_station?.startsWith("田原"))
        .sort(byRating)
  }
}

// 楽天の施設名は全角英数字と末尾の記号「＾」を含むため、表示用に整える
export const hotelName = (hotel: Hotel): string =>
  hotel.name
    .normalize("NFKC")
    .replace(/\s*\^\s*$/, "")
    .trim()
