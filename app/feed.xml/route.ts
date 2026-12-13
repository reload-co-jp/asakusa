import { getLatestContents } from "@/lib/data"
import { SITE_URL } from "@/lib/json-ld"
import { CATEGORIES } from "@/lib/types"
import { escapeXml, rssDate } from "@/lib/xml"

export const dynamic = "force-static"

const MIME: Record<string, string> = {
  gif: "image/gif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
}

// RSS 2.0フィード。Google Discoverのフォロー機能・Google News(パブリッシャーセンター)用
// https://developers.google.com/search/docs/appearance/google-discover#feed-guidelines
const SITE_NAME = "浅草ライブ"
const SITE_DESCRIPTION =
  "浅草エリアのイベント・新店舗・閉店・セール・POP UP・公演・祭り・地域ニュースを届ける浅草地域メディア"

export const GET = () => {
  const items = getLatestContents(50)
    .map((c) => {
      const url = `${SITE_URL}/content/${c.id}/`
      const ext = c.image_url?.split(".").pop()?.toLowerCase() ?? ""
      const image =
        c.image_url && MIME[ext]
          ? `\n<media:content url="${escapeXml(`${SITE_URL}${c.image_url}`)}" medium="image" type="${MIME[ext]}" />`
          : ""
      return `<item>
<title>${escapeXml(c.title)}</title>
<link>${url}</link>
<guid isPermaLink="true">${url}</guid>
<pubDate>${rssDate(c.published_at)}</pubDate>
<category>${escapeXml(CATEGORIES[c.category])}</category>
<description>${escapeXml(c.summary)}</description>${image}
</item>`
    })
    .join("\n")
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
<title>${escapeXml(SITE_NAME)}</title>
<link>${SITE_URL}/</link>
<description>${escapeXml(SITE_DESCRIPTION)}</description>
<language>ja</language>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
<image><url>${SITE_URL}/opengraph-image.png</url><title>${escapeXml(SITE_NAME)}</title><link>${SITE_URL}/</link></image>
${items}
</channel>
</rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } }
  )
}
