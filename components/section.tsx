"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

type SectionProps = {
  id: string
  title: string
  children: React.ReactNode
  className?: string
}

export function Section({ id, title, children, className }: SectionProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        end: "bottom 20%",
        scrub: false,
        markers: false,
      },
    })

    tl.fromTo(
      el.querySelector('[data-animate="title"]'),
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
    ).fromTo(
      el.querySelector('[data-animate="content"]'),
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
      "-=0.2",
    )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <div className="container mx-auto px-6 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl font-semibold mb-6"
        >
          {title}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
