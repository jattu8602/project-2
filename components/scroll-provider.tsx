"use client"

import type React from "react"
import { createContext, useContext, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

type ScrollContextType = {
  scroll?: null
  scrollTo: (target: string | HTMLElement) => void
}

const ScrollContext = createContext<ScrollContextType>({ scroll: null, scrollTo: () => {} })

export const useSmoothScroll = () => useContext(ScrollContext)

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const refresh = () => {
      try {
        ScrollTrigger.refresh()
      } catch {}
    }
    // Refresh once after mount and on resize
    const t = setTimeout(refresh, 100)
    window.addEventListener("resize", refresh)
    return () => {
      clearTimeout(t)
      window.removeEventListener("resize", refresh)
    }
  }, [])

  const scrollTo = (target: string | HTMLElement) => {
    const el = typeof target === "string" ? (document.querySelector(target) as HTMLElement | null) : target
    if (!el) return
    el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <ScrollContext.Provider value={{ scroll: null, scrollTo }}>
      <div>{children}</div>
    </ScrollContext.Provider>
  )
}
