import { Metadata } from "next"
import { FC } from "react"
import { Breadcrumbs, LinkList } from "@/components/elements/breadcrumbs"
import { Section } from "@/components/elements/content"
import { PlaceList } from "@/components/elements/place-list"
import { getGourmetPlacesByArea, gourmetAreas, localizePlace } from "@/lib/data"
import { alternates, getDictionary, Locale, localePath } from "@/lib/i18n"
import { GOURMET_GENRES, GourmetArea, GourmetGenre } from "@/lib/types"

type Props = { params: Promise<{ area: GourmetArea }> }

export const generateStaticParams = () => gourmetAreas.map((area) => ({ area }))

export const dynamicParams = false

// エリア名は施設データの翻訳を使う
const areaName = (area: GourmetArea, locale: Locale): string =>
  localizePlace(getGourmetPlacesByArea(area)[0], locale).area

// 掲載店舗のあるジャンルを件数の多い順に並べる
const groupByGenre = (area: GourmetArea) =>
  (Object.keys(GOURMET_GENRES) as GourmetGenre[])
    .map((genre) => ({
      genre,
      places: getGourmetPlacesByArea(area).filter(
        (place) => place.genre === genre
      ),
    }))
    .filter(({ places }) => places.length > 0)
    .sort((a, b) => b.places.length - a.places.length)

const pageText = async (area: GourmetArea) => {
  const { locale, t } = await getDictionary()
  const name = areaName(area, locale)
  const count = getGourmetPlacesByArea(area).length
  const genres = groupByGenre(area)
    .slice(0, 3)
    .map(({ genre }) => t.gourmetGenres[genre])
    .join(locale === "en" ? ", " : "、")
  return {
    name,
    title: t.gourmet.areaTitle(name, count),
    description: t.gourmet.areaDescription(name, count, genres),
  }
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { area } = await params
  const { locale, t } = await getDictionary()
  const path = `/gourmet/area/${area}/`
  const text = await pageText(area)
  const title = `${text.title}｜${t.siteName}`
  const { description } = text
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
  const { area } = await params
  const { locale, t } = await getDictionary()
  const { name, title, description } = await pageText(area)
  return (
    <>
      <Breadcrumbs
        items={[
          { name: t.nav.gourmet, href: "/gourmet/" },
          { name, href: `/gourmet/area/${area}/` },
        ]}
      />
      <Section
        description={
          <>
            {t.gourmet.areaIntros[area]}
            <br />
            {description}
          </>
        }
        eyebrow="GOURMET"
        level={1}
        title={title}
      >
        {groupByGenre(area).map(({ genre, places }) => (
          <Section
            id={genre}
            key={genre}
            more={{
              href: localePath(locale, `/gourmet/${genre}/`),
              label: t.gourmet.more(t.gourmetGenres[genre]),
            }}
            title={t.gourmetGenres[genre]}
          >
            <PlaceList headingLevel={3} places={places} />
          </Section>
        ))}
      </Section>
      <Section
        more={{
          href: localePath(locale, "/gourmet/"),
          label: t.gourmet.viewAll,
        }}
        title={t.gourmet.byArea}
      >
        <LinkList
          links={gourmetAreas
            .filter((other) => other !== area)
            .map((other) => ({
              name: areaName(other, locale),
              href: `/gourmet/area/${other}/`,
            }))}
        />
      </Section>
    </>
  )
}

export default Page
