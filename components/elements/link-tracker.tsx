"use client"

import { FC, useEffect } from "react"

// どの枠の内部リンクが押されたかをGA4へ送る。
// 枠は祖先要素の data-track 属性で区別し、属性のない枠は送らない
export const LinkTracker: FC = () => {
  useEffect(() => {
    const track = (event: MouseEvent) => {
      // auxclick は中クリックのほか右クリックでも発火する
      if (event.type === "auxclick" && event.button !== 1) return
      if (!(event.target instanceof Element)) return
      const link = event.target.closest<HTMLAnchorElement>("a[href]")
      const area = link?.closest<HTMLElement>("[data-track]")?.dataset.track
      if (!link || !area || link.origin !== location.origin) return
      window.gtag?.("event", "internal_link_click", {
        link_area: area,
        link_url: link.pathname,
      })
    }
    document.addEventListener("click", track)
    document.addEventListener("auxclick", track)
    return () => {
      document.removeEventListener("click", track)
      document.removeEventListener("auxclick", track)
    }
  }, [])
  return null
}
