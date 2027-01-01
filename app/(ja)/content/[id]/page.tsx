import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FC } from "react"
import { InArticleAd } from "@/components/elements/ad"
import {
  Breadcrumbs,
  Crumb,
  JsonLd,
  LinkList,
} from "@/components/elements/breadcrumbs"
import { EndedNotice } from "@/components/elements/ended-notice"
import { NearbyPlaces } from "@/components/elements/nearby-places"
import { googleMapsUrl, PlaceMap } from "@/components/elements/place-map"
import {
  AreaLabel,
  CategoryLabel,
  contentImageAlt,
  ContentList,
  formatContentPeriod,
  localized,
  Section,
} from "@/components/elements/content"
import { ShareButtons } from "@/components/elements/share-buttons"
import {
  contents,
  getAlternativeEvents,
  getContent,
  getPlace,
  getRelatedContents,
  getSource,
  isEnded,
  isTranslated,
} from "@/lib/data"
import { formatDate } from "@/lib/date"
import { alternates, getDictionary, localePath } from "@/lib/i18n"
import { postalAddress, SITE_URL } from "@/lib/json-ld"
import { renderMarkdown } from "@/lib/markdown"
import { linkPlaces } from "@/lib/place-links"
import { EVENT_CATEGORIES } from "@/lib/types"

export const generateStaticParams = () =>
  contents.map((content) => ({ id: String(content.id) }))

export const dynamicParams = false

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> => {
  const { id } = await params
  const original = getContent(Number(id))
  if (!original) return {}
  const { locale, t } = await getDictionary()
  const { content } = localized(original, locale)
  const title = `${content.title}｜${t.siteName}`
  const path = `/content/${content.id}/`
  return {
    title,
    description: content.summary,
    alternates: alternates(locale, path),
    // 未翻訳(日本語のまま)の翻訳版ページは重複になるためインデックスさせない
    ...(!isTranslated(original, locale) && {
      robots: { index: false, follow: true },
    }),
    openGraph: {
      title,
      description: content.summary,
      url: localePath(locale, path),
      images: content.image_url ? [content.image_url] : undefined,
      type: "article",
      publishedTime: content.published_at,
      section: t.categories[content.category],
    },
  }
}

const InfoRow: FC<{ label: string; value: string }> = ({ label, value }) => (
  <li style={{ display: "flex", fontSize: ".85rem", gap: ".5rem" }}>
    <span style={{ color: "var(--muted)", flexShrink: 0, width: "6rem" }}>
      {label}
    </span>
    <span style={{ color: "var(--ink-soft)" }}>{value}</span>
  </li>
)

const Page: FC<{ params: Promise<{ id: string }> }> = async ({ params }) => {
  const { id } = await params
  const original = getContent(Number(id))
  if (!original) notFound()
  const { locale, t } = await getDictionary()
  const { content, place } = localized(original, locale)
  const source = content.source_id ? getSource(content.source_id) : undefined
  const jaPlace = original.place_id ? getPlace(original.place_id) : undefined
  // 緯度経度があれば地図を表示し、構造化データにも含める
  const coords =
    jaPlace?.latitude != null && jaPlace.longitude != null
      ? { latitude: jaPlace.latitude, longitude: jaPlace.longitude }
      : undefined
  // 本文先頭の見出しがタイトルと同じならh1と重複するため除く
  const bodyHtml = linkPlaces(
    renderMarkdown(
      content.body.trimStart().replace(`## ${content.title}\n`, "")
    ),
    locale
  )
  const url = `${SITE_URL}${localePath(locale, `/content/${content.id}/`)}`
  const categoryCrumb: Crumb = {
    name: t.categories[content.category],
    href: `/category/${content.category}/`,
  }
  const crumbs: Crumb[] = [
    // カテゴリ名が「イベント」と同じ場合は「イベント › イベント」と重複するため省く
    ...((content.start_at || EVENT_CATEGORIES.includes(content.category)) &&
    categoryCrumb.name !== t.nav.events
      ? [{ name: t.nav.events, href: "/events/" }]
      : []),
    categoryCrumb,
    { name: content.title, href: `/content/${content.id}/` },
  ]
  const ended = content.start_at !== null && isEnded(content)
  const alternatives = ended
    ? getAlternativeEvents(original)
        .filter((event) => isTranslated(event, locale))
        .slice(0, 3)
    : []
  // 冒頭で案内したイベントは関連記事で繰り返さない
  const related = getRelatedContents(original, 6 + alternatives.length)
    .filter((item) => !alternatives.includes(item))
    .slice(0, 6)
  const operator = {
    "@type": "Organization",
    name: t.footer.operatorName,
    url: "https://reload.co.jp/",
  }
  // ページ上に表示している情報のみ構造化データに含める（座標は地図として表示）
  // Event は location 必須のため、場所不明なら NewsArticle として出す
  const jsonLd =
    content.start_at && place
      ? {
          "@context": "https://schema.org",
          "@type": "Event",
          name: content.title,
          description: content.summary,
          startDate: content.start_at,
          ...(content.end_at && { endDate: content.end_at }),
          ...(content.image_url && {
            image: `${SITE_URL}${content.image_url}`,
          }),
          url,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: {
            "@type": "Place",
            name: place.name,
            // 翻訳版でも住所は日本語の原文から PostalAddress に分解する
            address: postalAddress(jaPlace?.address ?? place.address),
            ...(coords && {
              geo: { "@type": "GeoCoordinates", ...coords },
              hasMap: googleMapsUrl(coords.latitude, coords.longitude),
            }),
          },
        }
      : {
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: content.title,
          description: content.summary,
          datePublished: content.published_at,
          dateModified: content.published_at,
          articleSection: t.categories[content.category],
          ...(content.image_url && {
            image: `${SITE_URL}${content.image_url}`,
          }),
          ...(source && {
            isBasedOn: source.url,
          }),
          mainEntityOfPage: url,
          // Google News/トップニュース向け。運営会社を著者・発行者とする
          author: operator,
          publisher: operator,
        }
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <article className="readable">
        <JsonLd data={jsonLd} />
        {content.image_url && (
          <Image
            alt={contentImageAlt(content, locale)}
            height={315}
            src={content.image_url}
            style={{
              aspectRatio: "800 / 315",
              height: "auto",
              margin: "0 0 1.5rem",
              objectFit: "cover",
              width: "100%",
            }}
            width={800}
          />
        )}
        <CategoryLabel category={content.category} locale={locale} />{" "}
        <AreaLabel area={content.area} locale={locale} />
        {ended && (
          <span
            style={{
              color: "var(--muted)",
              fontSize: ".72rem",
              marginLeft: ".6rem",
            }}
          >
            {t.content.ended}
          </span>
        )}
        <h1
          style={{
            color: "var(--ink)",
            fontWeight: 700,
            fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
            letterSpacing: ".02em",
            lineHeight: 1.5,
            margin: ".9rem 0 .6rem",
          }}
        >
          {content.title}
        </h1>
        <p
          style={{
            color: "var(--muted)",
            fontSize: ".78rem",
            margin: "0 0 1.5rem",
          }}
        >
          {t.content.published(formatDate(content.published_at, locale))}
        </p>
        {ended && <EndedNotice events={alternatives} />}
        <div
          className="prose"
          data-track="body"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
          style={{
            color: "var(--ink-soft)",
            fontSize: ".95rem",
            lineHeight: 1.9,
          }}
        />
        <InArticleAd />
        {(content.start_at || place || source) && (
          <ul
            style={{
              background: "var(--surface)",
              borderLeft: "2px solid var(--accent)",
              display: "grid",
              gap: ".6rem",
              listStyle: "none",
              margin: "2rem 0 0",
              padding: "1.25rem 1.5rem",
            }}
          >
            {content.start_at && (
              <InfoRow
                label={t.content.period}
                value={formatContentPeriod(content, locale)}
              />
            )}
            {place && <InfoRow label={t.content.place} value={place.name} />}
            {place && (
              <InfoRow label={t.content.address} value={place.address} />
            )}
            {source && <InfoRow label={t.content.source} value={source.name} />}
          </ul>
        )}
        {place && coords && (
          <PlaceMap
            {...coords}
            linkLabel={t.place.googleMaps}
            title={t.place.map(place.name)}
          />
        )}
        {place && (
          <p style={{ fontSize: ".85rem", margin: "1.5rem 0 0" }}>
            <Link
              href={localePath(locale, `/place/${place.id}/`)}
              style={{ color: "var(--accent)" }}
            >
              {t.content.placeLink(place.name)}
            </Link>
          </p>
        )}
        <p style={{ fontSize: ".85rem", margin: ".6rem 0 0" }}>
          <Link
            href={localePath(locale, categoryCrumb.href)}
            style={{ color: "var(--accent)" }}
          >
            {t.content.categoryLink(categoryCrumb.name)}
          </Link>
        </p>
        <p style={{ fontSize: ".85rem", margin: ".6rem 0 0" }}>
          <Link
            href={localePath(locale, `/area/${content.area}/`)}
            style={{ color: "var(--accent)" }}
          >
            {t.area.link(t.areas[content.area])}
          </Link>
        </p>
        {content.source_url && (
          <p style={{ fontSize: ".85rem", margin: ".6rem 0 0" }}>
            <a
              href={content.source_url}
              rel="noreferrer"
              style={{ color: "var(--accent)" }}
              target="_blank"
            >
              {t.content.official}
            </a>
          </p>
        )}
        {content.source_urls?.map((url) => (
          <p key={url} style={{ fontSize: ".85rem", margin: ".6rem 0 0" }}>
            <a
              href={url}
              rel="noreferrer"
              style={{ color: "var(--accent)" }}
              target="_blank"
            >
              {t.content.official}
            </a>
          </p>
        ))}
        <ShareButtons
          contentId={content.id}
          labels={t.content.share}
          title={content.title}
          url={url}
        />
      </article>
      {related.length > 0 && (
        <div style={{ margin: "4rem 0 0" }}>
          <Section title={t.content.related} track="related">
            <ContentList contents={related} />
          </Section>
        </div>
      )}
      <Section title={t.content.next} track="next_action">
        <LinkList
          links={[
            { name: t.nav.today, href: "/today/" },
            { name: t.nav.weekend, href: "/weekend/" },
            { name: t.nav.nextWeek, href: "/next-week/" },
            { name: t.nav.thisMonth, href: "/this-month/" },
            { name: t.nav.events, href: "/events/" },
          ]}
        />
      </Section>
      {jaPlace && <NearbyPlaces place={jaPlace} />}
    </>
  )
}

export default Page
