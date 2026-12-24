"use client"

import { FC, useState } from "react"

declare global {
  interface Window {
    // app/(ja)/layout.tsx のgtag-initで定義。読み込み前・ブロック時は未定義
    gtag?: (command: "event", name: string, params: object) => void
  }
}

type Labels = {
  label: string
  copy: string
  copied: string
  copyFailed: string
}

export const shareLinks = (url: string, title: string) => {
  const u = encodeURIComponent(url)
  const text = encodeURIComponent(title)
  return [
    {
      method: "x",
      name: "X",
      href: `https://x.com/intent/post?url=${u}&text=${text}`,
    },
    {
      method: "facebook",
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    },
    {
      method: "line",
      name: "LINE",
      href: `https://social-plugins.line.me/lineit/share?url=${u}`,
    },
  ]
}

// GA4の推奨イベント「share」としてクリックを送信する
const trackShare = (method: string, contentId: number) =>
  window.gtag?.("event", "share", {
    method,
    content_type: "article",
    item_id: String(contentId),
  })

export const ShareButtons: FC<{
  contentId: number
  labels: Labels
  title: string
  url: string
}> = ({ contentId, labels, title, url }) => {
  const [status, setStatus] = useState<"copied" | "copyFailed">()
  const copy = async () => {
    trackShare("copy_link", contentId)
    try {
      await navigator.clipboard.writeText(url)
      setStatus("copied")
    } catch {
      setStatus("copyFailed")
    }
  }
  return (
    <section aria-label={labels.label} className="share">
      <p className="share__label">{labels.label}</p>
      {shareLinks(url, title).map(({ method, name, href }) => (
        <a
          className="share__button"
          href={href}
          key={method}
          onClick={() => trackShare(method, contentId)}
          rel="noopener noreferrer"
          target="_blank"
        >
          {name}
        </a>
      ))}
      <button className="share__button" onClick={copy} type="button">
        {labels.copy}
      </button>
      <span className="share__status" role="status">
        {status && labels[status]}
      </span>
    </section>
  )
}
