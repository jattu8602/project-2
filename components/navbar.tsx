"use client"

import type React from "react"

import { useSmoothScroll } from "./scroll-provider"
import { useCallback } from "react"
import { cn } from "@/lib/utils"

const items = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const { scrollTo } = useSmoothScroll()

  const onClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      const el = document.querySelector(href) as HTMLElement | null
      if (el) scrollTo(el)
    },
    [scrollTo],
  )

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/50",
      )}
    >
      <nav className="container mx-auto px-6 sm:px-8 h-14 flex items-center justify-between">
        <a href="#home" onClick={(e) => onClick(e, "#home")} className="font-medium">
          Akash Verma
        </a>
        <ul className="hidden md:flex items-center gap-6 text-sm">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => onClick(e, item.href)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
