import { FC } from "react"
import { LinkList } from "@/components/elements/breadcrumbs"
import { Section } from "@/components/elements/content"
import { getNearbyGourmet, getNearbySpots, localizePlace } from "@/lib/data"
import { getDictionary, localePath } from "@/lib/i18n"
import { Place } from "@/lib/types"

// 施設の近くにある観光スポットとグルメへの内部リンク
export const NearbyPlaces: FC<{ place: Place }> = async ({ place }) => {
  const { latitude, longitude } = place
  if (latitude == null || longitude == null) return null
  const { locale, t } = await getDictionary()
  const { name } = localizePlace(place, locale)
  const toLinks = (items: Place[]) =>
    items.map((item) => ({
      name: localizePlace(item, locale).name,
      href: `/place/${item.id}/`,
    }))
  return (
    <>
      <Section
        more={{ href: localePath(locale, "/place/"), label: t.place.viewAll }}
        title={t.place.nearbySpots(name)}
        track="nearby_spots"
      >
        <LinkList
          links={toLinks(getNearbySpots(latitude, longitude, place.id))}
        />
      </Section>
      <Section
        more={{
          href: localePath(locale, "/gourmet/"),
          label: t.gourmet.viewAll,
        }}
        title={t.place.nearbyGourmet(name)}
        track="nearby_gourmet"
      >
        <LinkList
          links={toLinks(getNearbyGourmet(latitude, longitude, 8, place.id))}
        />
      </Section>
    </>
  )
}
