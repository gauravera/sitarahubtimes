export interface Article {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  image: string
  date: string
  featured: boolean
}

export interface Ad {
  id: string
  title: string
  imageUrl: string
  videoUrl?: string
  link: string
  position: 'top-banner' | 'left-sidebar' | 'right-sidebar' | 'middle' | 'bottom'
  aspectRatio: '5:2' | '1:1' | 'custom'
  width?: number
  height?: number
  active: boolean
  createdAt: string
}

export interface LayoutConfig {
  layout: {
    showLeftSidebar: boolean
    showRightSidebar: boolean
    mainContentLayout: string
    showTopAd: boolean
    showLeftAd: boolean
    showRightAd: boolean
    showMiddleAd: boolean
    showBottomAd: boolean
  }
  fonts: {
    heading: string
    body: string
    headingSize: number
    bodySize: number
  }
  colors: {
    primary: string
    accent: string
    background: string
    text: string
    secondaryText: string
  }
}
