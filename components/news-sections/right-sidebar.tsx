'use client'

import { motion } from 'motion/react'
import type { Article, LayoutConfig } from '@/types'

interface RightSidebarProps {
  articles: Article[]
  config: LayoutConfig
}

export default function RightSidebar({ articles, config }: RightSidebarProps) {
  const categories = ['Business', 'Technology', 'Health', 'Sports', 'Environment']

  return (
    <motion.aside
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="sticky top-8 space-y-6"
    >
      {/* Categories */}
      <section className="p-4 rounded border" style={{ borderColor: config.colors.accent }}>
        <h3
          style={{
            fontSize: `${config.fonts.headingSize - 10}px`,
            fontFamily: config.fonts.heading,
            color: config.colors.primary,
          }}
          className="font-bold mb-4"
        >
          Categories
        </h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ x: 5 }}
              className="block w-full text-left px-3 py-2 rounded transition hover:opacity-80"
              style={{
                backgroundColor: `${config.colors.accent}10`,
                color: config.colors.primary,
                fontSize: `${config.fonts.bodySize - 1}px`,
                fontFamily: config.fonts.body,
              }}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="p-4 rounded border" style={{ borderColor: config.colors.accent }}>
        <h3
          style={{
            fontSize: `${config.fonts.headingSize - 10}px`,
            fontFamily: config.fonts.heading,
            color: config.colors.primary,
          }}
          className="font-bold mb-3"
        >
          Subscribe
        </h3>
        <p
          style={{
            fontSize: `${config.fonts.bodySize - 2}px`,
            color: config.colors.secondaryText,
            marginBottom: '12px',
          }}
        >
          Get the latest news delivered
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="w-full py-2 rounded font-semibold text-white transition"
          style={{
            backgroundColor: config.colors.accent,
            fontSize: `${config.fonts.bodySize - 1}px`,
          }}
        >
          Subscribe
        </motion.button>
      </section>
    </motion.aside>
  )
}
