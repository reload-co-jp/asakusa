import { Metadata } from "next"
import { FC } from "react"
import { Breadcrumbs, JsonLd } from "@/components/elements/breadcrumbs"
import { ContentList, Section } from "@/components/elements/content"
import {
  EventNavigation,
  itemListJsonLd,
} from "@/components/elements/event-hub"
import { jstDateString } from "@/lib/date"
import { alternates, getDictionary, localePath } from "@/lib/i18n"
import { getNewYearSections, NEW_YEAR_SEASON } from "@/lib/new-year"

const path = "/new-year/"

const years = `${NEW_YEAR_SEASON.from.slice(0, 4)}-${NEW_YEAR_SEASON.to.slice(0, 4)}`

export const generateMetadata = async (): Promise<Metadata> => {
  const { locale, t } = await getDictionary()
  const title = `${t.newYear.title(years)}｜${t.siteName}`
  const { description } = t.newYear
  return {
    title,
    description,
    alternates: alternates(locale, path),
    // シーズン終了後は掲載0件の薄いページになるためインデックスさせない
    ...(getNewYearSections().length === 0 && {
      robots: { index: false, follow: true },
    }),
    openGraph: {
      title,
      description,
      type: "website",
      url: localePath(locale, path),
    },
  }
}

// 静的exportのため終了イベントの除外はビルド時に確定し、毎日のスケジュールビルドで更新する
const Page: FC = async () => {
  const { locale, t } = await getDictionary()
  const sections = getNewYearSections()
  return (
    <>
      <Breadcrumbs
        items={[
          { name: t.nav.events, href: "/events/" },
          { name: t.newYear.label, href: path },
        ]}
      />
      <JsonLd
        data={itemListJsonLd(
          sections.flatMap((section) =>
            section.contents.map((content) => content.id)
          ),
          locale
        )}
      />
      <Section
        description={
          <>
            {t.newYear.description}
            <br />
            {t.newYear.lead(jstDateString())}
          </>
        }
        eyebrow="NEW YEAR"
        level={1}
        title={t.newYear.heading(years)}
      >
        {sections.length === 0 && <ContentList contents={[]} />}
      </Section>
      {sections.map(({ key, contents }) => (
        <Section
          description={t.newYear.sections[key].description}
          eyebrow={key.toUpperCase()}
          id={key}
          key={key}
          title={t.newYear.sections[key].title}
        >
          <ContentList contents={contents} />
        </Section>
      ))}
      <EventNavigation current={path} />
    </>
  )
}

export default Page
