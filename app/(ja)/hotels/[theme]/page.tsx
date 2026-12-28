import { Metadata } from "next"
import { FC } from "react"
import { Breadcrumbs, LinkList } from "@/components/elements/breadcrumbs"
import { Section } from "@/components/elements/content"
import { HotelList } from "@/components/elements/hotel-list"
import { getHotelsByTheme } from "@/lib/hotels"
import { alternates, getDictionary, localePath } from "@/lib/i18n"
import { HOTEL_THEMES, HotelTheme } from "@/lib/types"

type Props = { params: Promise<{ theme: HotelTheme }> }

export const generateStaticParams = () =>
  HOTEL_THEMES.map((theme) => ({ theme }))

export const dynamicParams = false

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { theme } = await params
  const { locale, t } = await getDictionary()
  const path = `/hotels/${theme}/`
  const title = `${t.hotels.themes[theme].title}｜${t.siteName}`
  const { description } = t.hotels.themes[theme]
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

const Page: FC<Props> = async ({ params }) => {
  const { theme } = await params
  const { locale, t } = await getDictionary()
  const { label, title, description } = t.hotels.themes[theme]
  return (
    <>
      <Breadcrumbs
        items={[
          { name: t.hotels.label, href: "/hotels/" },
          { name: label, href: `/hotels/${theme}/` },
        ]}
      />
      <Section
        description={
          <>
            {description}
            <br />
            {t.hotels.note}
          </>
        }
        eyebrow="HOTELS"
        level={1}
        title={title}
      >
        <HotelList hotels={getHotelsByTheme(theme)} showDistance />
      </Section>
      <Section
        more={{ href: localePath(locale, "/hotels/"), label: t.hotels.viewAll }}
        title={t.hotels.byTheme}
      >
        <LinkList
          links={HOTEL_THEMES.filter((other) => other !== theme).map(
            (other) => ({
              name: t.hotels.themes[other].label,
              href: `/hotels/${other}/`,
            })
          )}
        />
      </Section>
    </>
  )
}

export default Page
