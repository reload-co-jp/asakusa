import Link from "next/link"
import { FC } from "react"
import { formatContentPeriod, localized } from "@/components/elements/content"
import { getDictionary, localePath } from "@/lib/i18n"
import { Content } from "@/lib/types"

// 終了したイベントの記事の冒頭で、開催中・開催予定のイベントを案内する
export const EndedNotice: FC<{ events: Content[] }> = async ({ events }) => {
  const { locale, t } = await getDictionary()
  return (
    <aside
      data-track="ended_alternatives"
      style={{
        background: "var(--surface)",
        borderLeft: "2px solid var(--accent)",
        margin: "0 0 2rem",
        padding: "1.25rem 1.5rem",
      }}
    >
      <p style={{ color: "var(--ink)", fontWeight: 700, margin: 0 }}>
        {t.content.endedNotice}
      </p>
      {events.length > 0 && (
        <>
          <p style={{ fontSize: ".85rem", margin: ".5rem 0 .75rem" }}>
            {t.content.endedAlternatives}
          </p>
          <ul
            style={{
              display: "grid",
              gap: ".75rem",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {events.map((event) => {
              const { content, place } = localized(event, locale)
              return (
                <li key={content.id} style={{ fontSize: ".9rem" }}>
                  <Link
                    href={localePath(locale, `/content/${content.id}/`)}
                    style={{ color: "var(--accent)" }}
                  >
                    {content.title}
                  </Link>
                  <span
                    style={{
                      color: "var(--muted)",
                      display: "block",
                      fontSize: ".78rem",
                    }}
                  >
                    {[formatContentPeriod(content, locale), place?.name]
                      .filter(Boolean)
                      .join(" / ")}
                  </span>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </aside>
  )
}
