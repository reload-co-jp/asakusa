import { Metadata } from "next"
import { FC } from "react"
import { Breadcrumbs, LinkList } from "@/components/elements/breadcrumbs"
import { Section } from "@/components/elements/content"
import { HotelList } from "@/components/elements/hotel-list"
import { getAllHotels } from "@/lib/hotels"
import { alternates, getDictionary, localePath } from "@/lib/i18n"
import { HOTEL_THEMES } from "@/lib/types"

const path = "/hotels/"

export const generateMetadata = async (): Promise<Metadata> => {
  const { locale, t } = await getDictionary()
  const count = getAllHotels().length
  const title = `${t.hotels.title(count)}｜${t.siteName}`
  const description = t.hotels.description(count)
  return {
    title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      title,
      description,
      type: "website",
      url: localePath(locale, path),
    },
  }
}

const Page: FC = async () => {
  const { t } = await getDictionary()
  const hotels = getAllHotels()
  return (
    <>
      <Breadcrumbs items={[{ name: t.hotels.label, href: path }]} />
      <Section
        description={
          <>
            {t.hotels.description(hotels.length)}
            <br />
            {t.hotels.note}
          </>
        }
        eyebrow="HOTELS"
        level={1}
        title={t.hotels.title(hotels.length)}
      >
        <LinkList
          links={HOTEL_THEMES.map((theme) => ({
            name: t.hotels.themes[theme].label,
            href: `/hotels/${theme}/`,
          }))}
        />
        <div style={{ marginTop: "1.5rem" }}>
          <HotelList hotels={hotels} showDistance />
        </div>
      </Section>
    </>
  )
}

export default Page
