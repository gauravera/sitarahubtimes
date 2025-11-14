'use client'

import { motion } from 'motion/react'
import type { Article, LayoutConfig } from '@/types'

interface LeftSidebarProps {
  articles: Article[]
  config: LayoutConfig
}

export default function LeftSidebar({ articles, config }: LeftSidebarProps) {
  // We'll show the 3 latest non-featured articles here
  const sidebarArticles = articles.filter(a => !a.featured).slice(0, 3)
  // Get trending articles (e.g., all articles, sliced)
  const trendingArticles = articles.slice(0, 3) // Using same slice as right-sidebar for example

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="space-y-6" // Increased spacing
    >
      {/* Section 1: Latest Updates (Restyled) */}
      <section className="p-4 rounded border" style={{ borderColor: config.colors.accent }}>
        <h2
          style={{
            fontSize: `${config.fonts.headingSize - 8}px`,
            fontFamily: config.fonts.heading,
            color: config.colors.primary,
          }}
          className="font-bold mb-4"
        >
          Latest Updates
        </h2>

        <div className="space-y-3">
          {sidebarArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="flex items-center gap-3 p-3 rounded border transition hover:shadow-lg cursor-pointer"
              style={{
                backgroundColor: config.colors.background,
                borderColor: `${config.colors.accent}40`, // Lighter border
              }}
            >
              {/* 1:1 Image Container */}
              <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                <img
                  src={article.image || "https://placehold.co/64x64/eee/aaa?text=IMG"}
                  alt={article.title}
                  className="w-full h-full object-cover"
                  onError={(e) => (e.currentTarget.src = "https://placehold.co/64x64/eee/aaa?text=IMG")}
                />
              </div>

              {/* Text Content */}
              <div className="flex-1">
                <h3
                  style={{
                    fontSize: `${config.fonts.bodySize}px`,
                    fontFamily: config.fonts.heading,
                    color: config.colors.primary,
                  }}
                  className="font-bold mb-1 line-clamp-2"
                >
                  {article.title}
                </h3>
                {/* Excerpt, hidden on mobile */}
                <p
                  style={{
                    fontSize: `${config.fonts.bodySize - 2}px`,
                    fontFamily: config.fonts.body,
                    color: config.colors.secondaryText,
                  }}
                  className="line-clamp-2 hidden md:block" // Hidden on mobile
                >
                  {article.excerpt}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Section 2: Trending (Added back & Restyled) */}
      <section className="p-4 rounded border" style={{ borderColor: config.colors.accent }}>
        <h3
          style={{
            fontSize: `${config.fonts.headingSize - 10}px`,
            fontFamily: config.fonts.heading,
            color: config.colors.primary,
          }}
          className="font-bold mb-4"
        >
          Trending
        </h3>
        <div className="space-y-3">
          {trendingArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex items-center gap-3 p-3 rounded border transition hover:shadow-lg cursor-pointer"
              style={{
                backgroundColor: config.colors.background,
                borderColor: `${config.colors.accent}40`, // Lighter border
              }}
            >
              {/* 1:1 Image Container */}
              <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                <img
                  src={article.image || "https://placehold.co/64x64/eee/aaa?text=IMG"}
                  alt={article.title}
                  className="w-full h-full object-cover"
                  onError={(e) => (e.currentTarget.src = "https://placehold.co/64x64/eee/aaa?text=IMG")}
                />
              </div>

              {/* Text Content */}
              <div className="flex-1">
                <h3
                  style={{
                    fontSize: `${config.fonts.bodySize}px`,
                    fontFamily: config.fonts.heading,
                    color: config.colors.primary,
                  }}
                  className="font-bold mb-1 line-clamp-2"
                >
                  {article.title}
                </h3>
                {/* Excerpt, hidden on mobile */}
                <p
                  style={{
                    fontSize: `${config.fonts.bodySize - 2}px`,
                    fontFamily: config.fonts.body,
                    color: config.colors.secondaryText,
                  }}
                  className="line-clamp-2 hidden md:block" // Hidden on mobile
                >
                  {article.excerpt}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

    </motion.div>
  )
}