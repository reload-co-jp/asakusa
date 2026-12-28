import { FC } from "react"
import { distanceMeters } from "@/lib/distance"
import { hotelName, KAMINARIMON } from "@/lib/hotels"
import { getDictionary } from "@/lib/i18n"
import { Hotel } from "@/lib/types"

// 楽天トラベルへのアフィリエイトリンク一覧
export const HotelList: FC<{
  hotels: Hotel[]
  showDistance?: boolean
}> = async ({ hotels, showDistance }) => {
  const { t } = await getDictionary()
  return (
    <ul
      style={{
        display: "grid",
        gap: ".75rem",
        listStyle: "none",
        margin: 0,
        padding: 0,
      }}
    >
      {hotels.map((hotel) => (
        <li key={hotel.id}>
          <a
            href={hotel.url}
            rel="sponsored noreferrer"
            style={{
              color: "var(--ink)",
              display: "flex",
              gap: ".75rem",
              textDecoration: "none",
            }}
            target="_blank"
          >
            {hotel.image_url && (
              // 楽天の画像をそのまま表示する(静的exportのため最適化なし)
              <img
                alt=""
                height={60}
                loading="lazy"
                src={hotel.image_url}
                style={{ flexShrink: 0, objectFit: "cover" }}
                width={80}
              />
            )}
            <span style={{ fontSize: ".85rem" }}>
              <strong style={{ display: "block" }}>{hotelName(hotel)}</strong>
              <span style={{ color: "var(--muted)" }}>
                {[
                  hotel.nearest_station,
                  hotel.review_average && `★${hotel.review_average}`,
                  hotel.min_charge && t.place.minCharge(hotel.min_charge),
                  showDistance &&
                    t.hotels.distance(
                      Math.round(distanceMeters(KAMINARIMON, hotel) / 10) * 10
                    ),
                ]
                  .filter(Boolean)
                  .join(" / ")}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
