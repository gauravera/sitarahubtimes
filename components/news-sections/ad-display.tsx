'use client'

import { motion } from 'motion/react'
import type { Ad } from '@/types'

interface AdDisplayProps {
  ad: Ad
  position: 'top-banner' | 'left-sidebar' | 'right-sidebar' | 'middle' | 'bottom'
}

export default function AdDisplay({ ad, position }: AdDisplayProps) {
  if (!ad || !ad.active) return null

  const getAspectRatioStyle = () => {
    const ratios = {
      '5:2': { width: '100%', aspectRatio: '5/2' },
      '1:1': { width: '100%', aspectRatio: '1/1' },
      custom: {
        width: ad.width || 300,
        height: ad.height || 300,
      },
    }
    return ratios[ad.aspectRatio] || ratios['5:2']
  }

  return (
    <motion.a
      href={ad.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="block rounded-lg overflow-hidden group cursor-pointer"
      style={getAspectRatioStyle()}
    >
      {ad.videoUrl ? (
        <video
          src={ad.videoUrl}
          className="w-full h-full object-cover group-hover:brightness-75 transition"
          autoPlay
          loop
          muted
        />
      ) : (
        <img
          src={ad.imageUrl || "/placeholder.svg"}
          alt={ad.title}
          className="w-full h-full object-cover group-hover:brightness-75 transition"
          onError={(e) => {
            ;(e.target as HTMLImageElement).src =
              '/impactful-advertisement.png'
          }}
        />
      )}
      <div className="absolute inset-0 flex items-end p-3 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition">
        <p className="text-white text-sm font-semibold">{ad.title}</p>
      </div>
    </motion.a>
  )
}
