'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'motion/react'
import { Eye } from 'lucide-react'
import type { Article, LayoutConfig } from '@/types'

interface MainContentProps {
  articles: Article[]
  config: LayoutConfig
}

export default function MainContent({ articles, config }: MainContentProps) {
  const featuredArticles = articles.slice(0, 4)
  const otherArticles = articles.slice(4)

  const [activeIndex, setActiveIndex] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const userScrolling = useRef(false)

  // Detect manual scrolling
  const onScroll = useCallback(() => {
    if (scrollRef.current) {
      userScrolling.current = true

      const { scrollLeft, clientWidth } = scrollRef.current
      const index = Math.round(scrollLeft / clientWidth)

      setActiveIndex(index)

      // Stop blocking auto-scroll after 1 second
      setTimeout(() => {
        userScrolling.current = false
      }, 1000)
    }
  }, [])

  // ⭐ AUTO-SCROLL EVERY 2 SECONDS
  useEffect(() => {
    const interval = setInterval(() => {
      if (!scrollRef.current) return
      if (userScrolling.current) return // don't auto-scroll while user scrolls

      const container = scrollRef.current
      const nextIndex = (activeIndex + 1) % featuredArticles.length

      container.scrollTo({
        left: container.clientWidth * nextIndex,
        behavior: 'smooth',
      })

      setActiveIndex(nextIndex)
    }, 2000)

    return () => clearInterval(interval)
  }, [activeIndex, featuredArticles.length])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="space-y-8"
    >
      {/* --- Featured Article Carousel --- */}
      {featuredArticles.length > 0 && (
        <section>
          <motion.div
            ref={scrollRef}
            onScroll={onScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth rounded-lg shadow-lg border hide-scrollbar"
            style={{ borderColor: config.colors.accent }}
          >
            {featuredArticles.map((article) => (
              <div
                key={article.id}
                className="w-full flex-shrink-0 snap-center relative aspect-[4/3] cursor-pointer group"
              >
                <img
                  src={article.image || 'https://placehold.co/800x600/eee/aaa?text=News'}
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <span
                    className="inline-block px-3 py-1 rounded text-xs font-bold mb-2 w-fit"
                    style={{
                      backgroundColor: config.colors.accent,
                      color: 'white',
                    }}
                  >
                    {article.category}
                  </span>

                  <h2
                    style={{
                      fontSize: `${config.fonts.headingSize - 4}px`,
                      fontFamily: config.fonts.heading,
                    }}
                    className="font-bold text-white line-clamp-2"
                  >
                    {article.title}
                  </h2>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {featuredArticles.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (scrollRef.current) {
                    scrollRef.current.scrollTo({
                      left: scrollRef.current.clientWidth * index,
                      behavior: 'smooth',
                    })
                  }
                  setActiveIndex(index)
                }}
                className={`w-2 h-2 rounded-full transition-all ${index === activeIndex ? 'w-4' : 'opacity-50'
                  }`}
                style={{ backgroundColor: config.colors.accent }}
              />
            ))}
          </div>
        </section>
      )}

      {/* --- Articles Grid (Unchanged) --- */}
      <div>
        <h2
          style={{
            fontSize: `${config.fonts.headingSize - 8}px`,
            fontFamily: config.fonts.heading,
            color: config.colors.primary,
          }}
          className="font-bold mb-4"
        >
          Today's News
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="rounded overflow-hidden shadow border transition cursor-pointer group"
              style={{
                backgroundColor: config.colors.background,
                borderColor: config.colors.accent,
              }}
            >
              <div className="overflow-hidden h-48">
                <img
                  src={article.image || "https://placehold.co/400x300/eee/aaa?text=News"}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  onError={(e) => (e.currentTarget.src = "https://placehold.co/400x300/eee/aaa?text=News")}
                />
              </div>

              <div className="p-4">
                <span
                  className="inline-block px-2 py-1 text-xs font-bold rounded mb-2"
                  style={{
                    backgroundColor: `${config.colors.accent}20`,
                    color: config.colors.accent,
                  }}
                >
                  {article.category}
                </span>

                <h3
                  style={{
                    fontSize: `${config.fonts.bodySize + 2}px`,
                    fontFamily: config.fonts.heading,
                    color: config.colors.primary,
                  }}
                  className="font-bold mb-2 line-clamp-2"
                >
                  {article.title}
                </h3>

                <p
                  style={{
                    fontSize: `${config.fonts.bodySize - 1}px`,
                    fontFamily: config.fonts.body,
                    color: config.colors.text,
                  }}
                  className="line-clamp-2 mb-3"
                >
                  {article.excerpt}
                </p>

                <div className="flex justify-between items-center">
                  <span
                    style={{
                      fontSize: `${config.fonts.bodySize - 2}px`,
                      color: config.colors.secondaryText,
                    }}
                  >
                    {article.date}
                  </span>
                  <Eye
                    size={16}
                    style={{ color: config.colors.accent }}
                    className="opacity-0 group-hover:opacity-100 transition"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
