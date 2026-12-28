import { Metadata } from "next"
import { FC } from "react"
import { Breadcrumbs, LinkList } from "@/components/elements/breadcrumbs"
import { ContentList, Section } from "@/components/elements/content"
import { HotelList } from "@/components/elements/hotel-list"
import { PlaceList } from "@/components/elements/place-list"
import {
  getFestivalContents,
  getNearbyGourmet,
  getNearbyHotels,
  getNextFestivalEvent,
  guidedFestivals,
} from "@/lib/data"
import { formatPeriod } from "@/lib/date"
import { getNextFestivalDates } from "@/lib/festival-dates"
import { alternates, getDictionary, Locale, localePath } from "@/lib/i18n"

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = () =>
  guidedFestivals.map(({ guide }) => ({ slug: guide.slug }))

export const dynamicParams = false

const getFestival = (slug: string) =>
  guidedFestivals.find(({ guide }) => guide.slug === slug)!

// 次回日程。発表済みの記事があれば優先し、なければ例年の決まり方から見込みを求める
const getNextDates = (slug: string, locale: Locale) => {
  const festival = getFestival(slug)
  const { rule } = festival.guide
  const event = getNextFestivalEvent(festival)
  // 祭り本体ではない関連イベントの日付を次回日程として出さない
  const announced = event?.category === "festival" && event.start_at
  const periods = announced
    ? [{ from: announced, to: event.end_at ?? announced }]
    : rule
      ? getNextFestivalDates(rule)
      : []
  if (periods.length === 0) return null
  return {
    announced: Boolean(announced),
    year: periods[0].from.slice(0, 4),
    text: periods
      .map((period) => formatPeriod(period, locale))
      .join(locale === "en" ? "; " : "、"),
  }
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { slug } = await params
  const { locale, t } = await getDictionary()
  const festival = getFestival(slug)
  const name = festival.name[locale]
  const path = `/festivals/${slug}/`
  const next = getNextDates(slug, locale)
  const title = `${t.festivals.detail.title(name, next?.year ?? "")}｜${t.siteName}`
  const description = t.festivals.detail.description(
    name,
    festival.date[locale],
    festival.venue[locale]
  )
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

// 静的exportのため次回日程はビルド時に確定し、毎日のスケジュールビルドで更新する
const Page: FC<Props> = async ({ params }) => {
  const { slug } = await params
  const { locale, t } = await getDictionary()
  const text = t.festivals.detail
  const festival = getFestival(slug)
  const { guide } = festival
  const name = festival.name[locale]
  const next = getNextDates(slug, locale)
  const articles = getFestivalContents(festival).slice(0, 8)
  const rows = [
    ...(next
      ? [
          {
            label: next.announced ? text.announced : text.expected,
            value: next.text,
          },
        ]
      : []),
    { label: text.usual, value: festival.date[locale] },
    { label: text.venue, value: festival.venue[locale] },
    { label: text.access, value: guide.access[locale] },
  ]
  return (
    <>
      <Breadcrumbs
        items={[
          { name: t.nav.events, href: "/events/" },
          { name: t.festivals.label, href: "/festivals/" },
          { name, href: `/festivals/${slug}/` },
        ]}
      />
      <Section
        description={festival.description[locale]}
        eyebrow="FESTIVALS"
        level={1}
        title={text.title(name, next?.year ?? "")}
      >
        <dl
          style={{
            background: "var(--surface)",
            borderLeft: "2px solid var(--accent)",
            display: "grid",
            fontSize: ".9rem",
            gap: ".8rem",
            margin: 0,
            padding: "1.25rem 1.5rem",
          }}
        >
          {rows.map(({ label, value }) => (
            <div key={label}>
              <dt style={{ color: "var(--muted)", fontSize: ".75rem" }}>
                {label}
              </dt>
              <dd style={{ margin: 0 }}>{value}</dd>
            </div>
          ))}
        </dl>
        {next && !next.announced && (
          <p style={{ color: "var(--muted)", fontSize: ".75rem" }}>
            {text.expectedNote}
          </p>
        )}
      </Section>
      <Section title={text.highlights}>
        <ul style={{ lineHeight: 1.9, margin: 0, paddingLeft: "1.25rem" }}>
          {guide.highlights.map((highlight) => (
            <li key={highlight.ja}>{highlight[locale]}</li>
          ))}
        </ul>
      </Section>
      {articles.length > 0 && (
        <Section title={text.news(name)}>
          <ContentList contents={articles} />
        </Section>
      )}
      <Section
        more={{
          href: localePath(locale, "/gourmet/"),
          label: t.gourmet.viewAll,
        }}
        title={text.gourmet}
      >
        <PlaceList
          headingLevel={3}
          places={getNearbyGourmet(guide.latitude, guide.longitude)}
        />
      </Section>
      <Section
        description={t.hotels.note}
        more={{ href: localePath(locale, "/hotels/"), label: t.hotels.viewAll }}
        title={text.hotels}
      >
        <HotelList
          hotels={getNearbyHotels(guide.latitude, guide.longitude, 5)}
        />
      </Section>
      <Section
        more={{
          href: localePath(locale, "/festivals/"),
          label: t.festivals.label,
        }}
        title={text.others}
      >
        <LinkList
          links={guidedFestivals
            .filter((other) => other.guide.slug !== slug)
            .map((other) => ({
              name: other.name[locale],
              href: `/festivals/${other.guide.slug}/`,
            }))}
        />
      </Section>
    </>
  )
}

export default Page
