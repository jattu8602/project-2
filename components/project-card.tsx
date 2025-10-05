"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type ProjectCardProps = {
  title: string
  description: string
  features: string[]
  tech: string
  imageSrc: string
  links: { label: string; href: string }[]
  className?: string
}

export function ProjectCard({ title, description, features, tech, imageSrc, links, className }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4 }}
      className={cn("grid grid-cols-1 md:grid-cols-2 gap-6 rounded-lg border border-border overflow-hidden", className)}
    >
      <div className="relative aspect-[16/10]">
        <Image
          src={imageSrc || "/placeholder.svg"}
          alt={`${title} screenshot`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
          priority={false}
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">
          {features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm">
          <span className="font-medium">Tech Stack:</span> {tech}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-md bg-secondary text-secondary-foreground px-3 py-1.5 text-xs"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
