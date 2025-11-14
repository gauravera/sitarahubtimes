'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Settings } from 'lucide-react'
import NewsHeader from './news-sections/header'
import LeftSidebar from './news-sections/left-sidebar'
import MainContent from './news-sections/main-content'
import RightSidebar from './news-sections/right-sidebar'
import { getLayoutConfig } from '@/lib/storage'
import type { LayoutConfig } from '@/types'

interface PublicNewssiteProps {
  onAdminClick: () => void
}

export default function PublicNewssite({ onAdminClick }: PublicNewssiteProps) {
  const [config, setConfig] = useState<LayoutConfig | null>(null)
  const [articles] = useState([
    {
      id: '1',
      title: 'Global Markets Rally on Strong Economic Data',
      excerpt: 'International markets surge as new economic indicators show robust growth across major economies.',
      content: 'Full content about global markets...',
      category: 'Business',
      image: '/stock-market-trading.jpg',
      date: '2 hours ago',
      featured: true,
    },
    {
      id: '2',
      title: 'Tech Giants Announce New AI Initiative',
      excerpt: 'Leading technology companies collaborate on AI safety standards and development framework.',
      content: 'Full content about AI initiative...',
      category: 'Technology',
      image: '/artificial-intelligence-technology.png',
      date: '4 hours ago',
      featured: false,
    },
    {
      id: '3',
      title: 'Climate Summit Reaches Historic Agreement',
      excerpt: 'World leaders commit to ambitious carbon reduction targets in unprecedented climate deal.',
      content: 'Full content about climate summit...',
      category: 'Environment',
      image: '/climate-change-renewable-energy.jpg',
      date: '6 hours ago',
      featured: false,
    },
    {
      id: '4',
      title: 'Innovation in Healthcare Technology',
      excerpt: 'New breakthrough in medical imaging provides faster and more accurate diagnostics.',
      content: 'Full content about healthcare...',
      category: 'Health',
      image: '/medical-technology-healthcare.jpg',
      date: '8 hours ago',
      featured: false,
    },
    {
      id: '5',
      title: 'Sports Championship Finals Set',
      excerpt: 'Top teams advance to championship finals in thrilling playoff matches.',
      content: 'Full content about sports...',
      category: 'Sports',
      image: '/sports-championship-match.jpg',
      date: '10 hours ago',
      featured: false,
    },
  ])

  useEffect(() => {
    const savedConfig = getLayoutConfig()
    setConfig(savedConfig)
  }, [])

  if (!config) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">Loading configuration...</p>
          <div className="w-8 h-8 border-4 border-slate-300 border-t-slate-900 rounded-full animate-spin mx-auto" />
        </div>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: config.colors.background,
        color: config.colors.text,
        fontFamily: config.fonts.body,
      }}
    >
      {/* Header */}
      <NewsHeader config={config} />

      {/* Admin Access Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={onAdminClick}
        className="fixed bottom-6 right-6 p-3 rounded-full shadow-lg hover:shadow-xl transition-all z-40"
        style={{
          backgroundColor: config.colors.accent,
          color: 'white',
        }}
      >
        <Settings size={24} />
      </motion.button>

      {/* Main Layout */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          {config.layout.showLeftSidebar && (
            <LeftSidebar articles={articles} config={config} />
          )}

          {/* Main Content */}
          <div className={config.layout.showLeftSidebar ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <MainContent articles={articles} config={config} />
          </div>

          {/* Right Sidebar */}
          {config.layout.showRightSidebar && (
            <RightSidebar articles={articles} config={config} />
          )}
        </div>
      </div>
    </div>
  )
}
