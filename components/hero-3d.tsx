"use client"

import { Canvas } from "@react-three/fiber"
import { Environment, Float } from "@react-three/drei"
import { motion } from "framer-motion"
import { useEffect } from "react"

function BrandGem() {
  return (
    <Float speed={1.5} rotationIntensity={1.2} floatIntensity={1}>
      <mesh castShadow receiveShadow>
        <icosahedronGeometry args={[1.2, 0]} />
        {/* Use theme token feel: a neutral material with slight metallic */}
        <meshStandardMaterial color="hsl(220 10% 60%)" metalness={0.6} roughness={0.2} />
      </mesh>
    </Float>
  )
}

export function Hero3D() {
  useEffect(() => {
    // Ensuring any images drawn to canvas would set crossOrigin, if used
    const img = new Image()
    img.crossOrigin = "anonymous"
  }, [])

  return (
    <section id="home" className="relative w-full h-screen">
      <Canvas shadows camera={{ position: [0, 0, 4], fov: 55 }} className="absolute inset-0">
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 4, 4]} intensity={1} castShadow />
        <Environment preset="studio" />
        <BrandGem />
      </Canvas>

      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-6 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <p className="text-sm tracking-wide text-muted-foreground mb-3">Portfolio</p>
            <h1 className="text-3xl sm:text-5xl font-semibold text-balance">Hi, I&apos;m Akash Verma</h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-pretty text-muted-foreground">
              A Software Developer with a passion for building efficient and scalable backend systems. I love solving
              complex problems with clean code.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm"
              >
                Contact Me
              </a>
              <a
                href="/Akash_Verma_Resume.pdf"
                className="inline-flex items-center rounded-md bg-secondary text-secondary-foreground px-4 py-2 text-sm"
              >
                View My Resume
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <a
                href="https://www.linkedin.com/in/akash-verma-dev"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                LinkedIn
              </a>
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="underline underline-offset-4">
                GitHub
              </a>
              <a href="https://leetcode.com/" target="_blank" rel="noreferrer" className="underline underline-offset-4">
                LeetCode
              </a>
              <a href="https://medium.com/" target="_blank" rel="noreferrer" className="underline underline-offset-4">
                Medium
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle gradient overlay to improve text contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
    </section>
  )
}
