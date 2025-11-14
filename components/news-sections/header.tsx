'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation' // <-- Import usePathname here
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Search,
  Menu,
  X,
  TrendingUp,
  SearchIcon,
} from 'lucide-react'

// Mock Data
const MOCK_ARTICLES = [
  { id: 1, title: 'Economy & Policy: A Deep Dive', href: '/category/economy' },
  { id: 2, title: 'Banking & Finance: The Future of Money', href: '/category/banking' },
  { id: 3, title: 'Companies & Markets Report', href: '/category/companies' },
  { id: 4, title: 'New Economy & AI: The Revolution is Here', href: '/category/ai' },
  { id: 5, title: 'Global Markets Rally', href: '/article/global-markets' },
  { id: 6, title: 'Tech Giants Announce New AI Initiative', href: '/article/ai-initiative' },
  { id: 7, title: 'Understanding New Banking Policies', href: '/article/banking-policies' },
]

const MOCK_TRENDING = [
  { id: 1, title: 'The Future of AI in Economy', href: '/article/ai-economy' },
  { id: 2, title: 'Central Bank Interest Rate Hikes', href: '/article/interest-rates' },
  { id: 3, title: 'Tech Quarterly Earnings', href: '/article/tech-earnings' },
]

// Live Clock Component
const LiveClock = () => {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex items-center gap-2 bg-opacity-10 px-3 py-1.5 rounded-md">
      <span className="text-sm font-medium text-white">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
      </span>
      <span className="text-sm text-white opacity-80 hidden sm:inline">
        - {time.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </span>
    </div>
  )
}

// Search Modal
const SearchModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const results = useMemo(() => MOCK_ARTICLES.filter(a =>
    a.title.toLowerCase().includes(searchTerm.toLowerCase())
  ), [searchTerm])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-white z-50 p-4"
        >
          <div className="container mx-auto max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Search</h2>
              <button onClick={onClose} className="p-2 hover:text-orange-600">
                <X size={24} />
              </button>
            </div>

            <div className="relative mb-8">
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Type to search..."
                className="w-full p-4 pl-12 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                autoFocus
              />
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>

            {searchTerm ? (
              <div className="space-y-3">
                {results.length > 0 ? (
                  results.map(r => (
                    <Link
                      key={r.id}
                      href={r.href}
                      className="block p-3 rounded-lg hover:bg-slate-100"
                      onClick={onClose}
                    >
                      {r.title}
                    </Link>
                  ))
                ) : (
                  <p className="text-slate-500">No results found.</p>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <TrendingUp size={20} /> Trending News
                </h3>
                {MOCK_TRENDING.map(t => (
                  <Link
                    key={t.id}
                    href={t.href}
                    className="block p-3 rounded-lg hover:bg-slate-100"
                    onClick={onClose}
                  >
                    {t.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Mobile Menu
const MobileMenu = ({
  isOpen,
  onClose,
  topLinks,
  mainLinks,
}: any) => {

  const pathname = usePathname()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed inset-0 bg-white z-50 p-4"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl text-orange-600 font-extrabold">sitarahubtimes.com</h2>
            <button onClick={onClose} className="p-2 hover:text-orange-600">
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-4">
            {mainLinks.map((link: any) => (
              <Link
                key={link.name}
                href={link.href}
                className={`
                  text-lg font-semibold p-3 rounded-lg
                  ${pathname === link.href
                    ? 'bg-orange-100 text-orange-700'
                    : 'text-slate-700 hover:bg-slate-100'}
                `}
                onClick={onClose}
              >
                {link.name}
              </Link>
            ))}

            <div className="border-t my-4"></div>

            <h3 className="text-sm font-bold text-slate-500 px-3 uppercase tracking-wide">Categories</h3>

            {topLinks.map((link: any) => (
              <Link
                key={link.name}
                href={link.href}
                className={`
                  text-base p-3 rounded-lg
                  ${pathname === link.href
                    ? 'bg-orange-100 text-orange-700'
                    : 'text-slate-600 hover:bg-slate-100'}
                `}
                onClick={onClose}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// MAIN HEADER
export default function NewsHeader() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname() // <-- Use pathname here

  const topNavLinks = [
    { name: 'Economy & Policy', href: '/category/economy' },
    { name: 'Banking & Finance', href: '/category/banking' },
    { name: 'Companies & Markets', href: '/category/companies' },
    { name: 'New Economy & AI', href: '/category/ai' },
  ]

  const mainNavLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <>
      <motion.header initial={{ y: -100 }} animate={{ y: 0 }} className="shadow-sm">

        {/* TOP ORANGE BAR */}
        <div className="bg-orange-600 text-white">
          <div className="container mx-auto px-4 py-2 flex justify-between items-center">

            <LiveClock />

            <div className="flex items-center gap-4">

              {/* Top Nav (desktop only) */}
              <nav className="hidden lg:flex items-center gap-4 border-r border-white/40 pr-4">
                {topNavLinks.map(link => (
                  <Link
                    key={link.name}
                    href={link.href}
                    // --- vvv THIS IS THE FIX vvv ---
                    className={`
                      text-xs font-semibold transition
                      ${pathname === link.href
                        ? 'text-white' // Active link
                        : 'text-white/80 hover:text-white'} // Inactive link
                    `}
                  // --- ^^^ THIS IS THE FIX ^^^ ---
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              {/* Always Visible Social Icons */}
              <div className="flex items-center gap-5">
                <a href="#" className="hover:text-orange-200"><Facebook size={16} /></a>
                <a href="#" className="hover:text-orange-200"><Instagram size={16} /></a>
                <a href="#" className="hover:text-orange-200"><Twitter size={16} /></a>
                <a href="#" className="hover:text-orange-200"><Youtube size={16} /></a>
                <a href="#" className="hover:text-orange-200"><Mail size={16} /></a>
              </div>

            </div>
          </div>
        </div>

        {/* Navigation Bar */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">

            {/* Desktop */}
            <div className="hidden lg:flex flex-1">
              <Link href="/">
                <h1 className="text-3xl font-extrabold text-orange-600">sitarahubtimes.com</h1>
              </Link>
            </div>

            <div className="hidden lg:flex flex-1 justify-center">
              <nav className="flex items-center gap-5">
                {mainNavLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    // --- vvv THIS IS THE FIX vvv ---
                    className={`
                      text-base font-semibold transition
                      ${pathname === link.href
                        ? 'text-orange-600' // Active link
                        : 'text-slate-700 hover:text-orange-600'} // Inactive link
                    `}
                  // --- ^^^ THIS IS THE FIX ^^^ ---
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="hidden lg:flex flex-1 justify-end">
              <button onClick={() => setIsSearchOpen(true)} className="p-2 hover:text-orange-600">
                <Search size={20} />
              </button>
            </div>

            {/* Mobile */}
            <div className="flex lg:hidden justify-between items-center w-full">
              <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 hover:text-orange-600">
                <Menu size={22} />
              </button>

              <Link href="/">
                <h1 className="text-xl font-extrabold text-orange-600">sitarahubtimes.com</h1>
              </Link>

              <button onClick={() => setIsSearchOpen(true)} className="p-2 hover:text-orange-600">
                <Search size={20} />
              </button>
            </div>

          </div>
        </div>
      </motion.header>

      {/* Modals */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        topLinks={topNavLinks}
        mainLinks={mainNavLinks}
      />
    </>
  )
}