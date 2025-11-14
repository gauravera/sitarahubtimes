import type { Article, Ad, LayoutConfig } from '@/types'

const ARTICLES_KEY = 'newshub_articles'
const ADS_KEY = 'newshub_ads'
const CONFIG_KEY = 'newshub_config'

const defaultConfig: LayoutConfig = {
  layout: {
    showLeftSidebar: true,
    showRightSidebar: true,
    mainContentLayout: 'grid',
    showTopAd: true,
    showLeftAd: true,
    showRightAd: true,
    showMiddleAd: true,
    showBottomAd: true,
  },
  fonts: {
    heading: 'Georgia, serif',
    body: 'system-ui, -apple-system, sans-serif',
    headingSize: 32,
    bodySize: 16,
  },
  colors: {
    primary: '#1e293b',
    accent: '#2563eb',
    background: '#ffffff',
    text: '#000000',
    secondaryText: '#64748b',
  },
}

export function getSavedArticles(): Article[] {
  if (typeof window === 'undefined') return []
  const saved = localStorage.getItem(ARTICLES_KEY)
  return saved ? JSON.parse(saved) : []
}

export function saveArticles(articles: Article[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles))
}

export function getSavedAds(): Ad[] {
  if (typeof window === 'undefined') return []
  const saved = localStorage.getItem(ADS_KEY)
  return saved ? JSON.parse(saved) : []
}

export function saveAds(ads: Ad[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(ADS_KEY, JSON.stringify(ads))
}

export function getLayoutConfig(): LayoutConfig {
  if (typeof window === 'undefined') return defaultConfig
  const saved = localStorage.getItem(CONFIG_KEY)
  return saved ? JSON.parse(saved) : defaultConfig
}

export function saveLayoutConfig(config: LayoutConfig): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
}
