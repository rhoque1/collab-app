"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { forwardRef } from "react"

interface PortfolioGalleryProps {
  title?: string;
  archiveButton?: {
    text: string;
    href: string;
  };
  images?: Array<{
    src: string;
    alt: string;
    title?: string;
  }>;
  className?: string;
  maxHeight?: number;
  spacing?: string;
  onImageClick?: (index: number) => void;
  selectedIndex?: number | null;
  pauseOnHover?: boolean;
  marqueeRepeat?: number;
}

export const PortfolioGallery = forwardRef<HTMLDivElement, PortfolioGalleryProps>(function PortfolioGallery({
  title = "Browse my library",
  archiveButton = {
    text: "View gallery",
    href: "/work"
  },
  images: customImages,
  className = "",
  maxHeight = 120,
  spacing = "-space-x-56 md:-space-x-64",
  onImageClick,
  selectedIndex = null,
  pauseOnHover = true,
  marqueeRepeat = 4
}: PortfolioGalleryProps, ref) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const defaultImages = [
    { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80", alt: "SaaS Dashboard Design" },
    { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80", alt: "Web Development" },
    { src: "https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=800&h=600&fit=crop&q=80", alt: "E-Commerce Platform" },
    { src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&q=80", alt: "Mobile App Design" },
    { src: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop&q=80", alt: "Brand Identity" },
    { src: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop&q=80", alt: "Marketing Campaign" },
  ]

  const images = customImages || defaultImages

  return (
    <>
    <style>{`
        @keyframes iridescent {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .iri-border {
          background: linear-gradient(135deg, #00e5ff, #a855f7, #ec4899, #f97316, #facc15, #00e5ff);
          background-size: 300% 300%;
          animation: iridescent 4s ease infinite;
          padding: 1.5px;
        }
      `}</style>
      <section
        
  aria-label={title}
  className={`relative py-20 px-4 overflow-visible ${className}`}
  id="archives"
>
  <div ref={ref} className="max-w-7xl mx-auto overflow-visible">
        {/* Header */}
        <div className="relative z-10 text-center pt-16 pb-8 px-8">
          <h2 className="text-[3.5rem] md:text-[5.5rem] font-bold text-foreground mb-8 text-balance">{title}</h2>
          <Link
            href={archiveButton.href}
            className="inline-flex items-center gap-3 bg-foreground text-background px-6 py-3 rounded-full font-medium hover:bg-foreground/90 transition-colors group mb-20"
          >
            <span>{archiveButton.text}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Desktop 3D fan */}
          <div className="hidden md:block relative overflow-x-clip overflow-hidden h-[420px] -mb-[0px]">
             <div className={`flex ${spacing} pt-0 items-end justify-center w-full absolute bottom-[-60px] left-0 right-0`}>
              {images.map((image, index) => {
                const totalImages = images.length
                const middle = (totalImages - 1) / 2
                const offset = index - middle
                const rotateY = offset * -10
                const rotateZ = offset * 3
                const xTranslate = offset * 12
                const distanceFromMiddle = Math.abs(offset)
                const staggerOffset = maxHeight - distanceFromMiddle * 18
                const zIndex = totalImages - Math.round(distanceFromMiddle)
                const isHovered = hoveredIndex === index
                const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index
                const yOffset = isHovered ? -220 : isOtherHovered ? -staggerOffset * 0.1 : -staggerOffset * 0.3

                return (
                  <motion.div
                    key={index}
                    className="group cursor-pointer flex-shrink-0"
                    style={{ zIndex }}
                    initial={{
                      transform: `perspective(2000px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) translateX(${xTranslate}px) translateY(200px)`,
                      opacity: 0,
                    }}
                    animate={{
                      transform: `perspective(2000px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) translateX(${xTranslate}px) translateY(${yOffset}px)`,
                      opacity: selectedIndex === index ? 0 : 1,
                    }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.06,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                    onHoverStart={() => setHoveredIndex(index)}
                    onHoverEnd={() => setHoveredIndex(null)}
                    onClick={() => onImageClick?.(index)}
                  >
                    <motion.div
                      layoutId={`card-${index}`}
                      className="iri-border rounded-xl"
                      style={{ boxShadow: `
                        rgba(0,0,0,0.01) 0.796192px 0px 0.796192px 0px,
                        rgba(0,0,0,0.03) 2.41451px 0px 2.41451px 0px,
                        rgba(0,0,0,0.08) 6.38265px 0px 6.38265px 0px,
                        rgba(0,0,0,0.25) 20px 0px 20px 0px
                      `,
                    }}
                  >
                  <div className="relative aspect-video w-72 md:w-80 lg:w-[22rem] rounded-xl overflow-hidden transition-transform duration-300 group-hover:scale-105">
                      <img
                        src={image.src || "/placeholder.svg"}
                        alt={image.alt}
                        className="w-full h-full object-cover object-left-top"
                        loading="lazy"
                        decoding="async"
                      />
                      </div>
                      </motion.div>
                  </motion.div>
                )
              })}
            </div>
          </div>

        {/* Mobile marquee */}
        <div className="block md:hidden relative pb-8">
          <div className={cn("group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]", "flex-row")}>
            {Array(marqueeRepeat).fill(0).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "flex shrink-0 justify-around [gap:var(--gap)]",
                  "animate-marquee flex-row",
                  { "group-hover:[animation-play-state:paused]": pauseOnHover }
                )}
              >
                {images.map((image, index) => (
                  <div
                    key={`${i}-${index}`}
                    className="group cursor-pointer flex-shrink-0"
                    onClick={() => onImageClick?.(index)}
                  >
                   <div
                      className="iri-border rounded-lg"
                      style={{
                        boxShadow: `
                          rgba(0,0,0,0.01) 0.796192px 0px 0.796192px 0px,
                          rgba(0,0,0,0.03) 2.41451px 0px 2.41451px 0px,
                          rgba(0,0,0,0.08) 6.38265px 0px 6.38265px 0px,
                          rgba(0,0,0,0.25) 20px 0px 20px 0px
                        `,
                      }}
                    >
                    <div className="relative aspect-video w-64 rounded-lg overflow-hidden transition-transform duration-300 group-hover:scale-105">
                      <img
                        src={image.src || "/placeholder.svg"}
                        alt={image.alt}
                        className="w-full h-full object-cover object-left-top"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    </div>
                    </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      </section>
      </>
  )
})