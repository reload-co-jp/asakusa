export const escapeXml = (s: string): string =>
  s.replace(
    /[<>&'"]/g,
    (c) =>
      ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[
        c
      ]!
  )

// "YYYY-MM-DD"(JST)をRSSのpubDate(RFC 822)にする
export const rssDate = (date: string): string =>
  new Date(`${date}T00:00:00+09:00`).toUTCString()
