'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Plus, Trash2, Edit2, Eye, EyeOff } from 'lucide-react'
import AdForm from './ad-form'
import { getSavedAds, saveAds } from '@/lib/storage'
import type { Ad } from '@/types'

export default function AdManagementTab() {
  const [ads, setAds] = useState<Ad[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const saved = getSavedAds()
    setAds(saved)
  }, [])

  const handleSaveAd = (ad: Ad) => {
    if (editingId) {
      const updated = ads.map((a) => (a.id === editingId ? ad : a))
      setAds(updated)
      saveAds(updated)
      setEditingId(null)
    } else {
      const newAds = [...ads, ad]
      setAds(newAds)
      saveAds(newAds)
    }
    setShowForm(false)
  }

  const handleDeleteAd = (id: string) => {
    const updated = ads.filter((a) => a.id !== id)
    setAds(updated)
    saveAds(updated)
  }

  const handleToggleActive = (id: string) => {
    const updated = ads.map((a) =>
      a.id === id ? { ...a, active: !a.active } : a
    )
    setAds(updated)
    saveAds(updated)
  }

  const getAspectRatioLabel = (ratio: string, width?: number, height?: number) => {
    if (ratio === 'custom' && width && height) {
      return `${width}x${height}`
    }
    return ratio
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Advertisements</h2>
        {!showForm && (
          <motion.button
            onClick={() => {
              setShowForm(true)
              setEditingId(null)
            }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            <Plus size={20} />
            New Ad
          </motion.button>
        )}
      </div>

      {showForm && (
        <AdForm
          onSave={handleSaveAd}
          onCancel={() => {
            setShowForm(false)
            setEditingId(null)
          }}
          initialData={editingId ? ads.find((a) => a.id === editingId) : undefined}
        />
      )}

      <div className="space-y-4">
        {ads.map((ad) => (
          <motion.div
            key={ad.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`bg-white p-6 rounded border transition ${
              ad.active ? 'border-slate-200 hover:shadow-lg' : 'border-slate-100'
            } ${!ad.active ? 'opacity-60' : ''}`}
          >
            <div className="flex justify-between items-start gap-4">
              {ad.imageUrl && (
                <div className="w-32 h-32 rounded bg-slate-100 overflow-hidden flex-shrink-0">
                  <img
                    src={ad.imageUrl || "/placeholder.svg"}
                    alt={ad.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {ad.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{ad.link}</p>
                  </div>
                  {ad.videoUrl && (
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                      Video
                    </span>
                  )}
                </div>
                <div className="flex gap-4 mt-4 text-xs flex-wrap">
                  <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded">
                    {ad.position.replace('-', ' ').toUpperCase()}
                  </span>
                  <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded">
                    {getAspectRatioLabel(ad.aspectRatio, ad.width, ad.height)}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 ml-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => handleToggleActive(ad.id)}
                  className="p-2 hover:bg-slate-100 rounded transition"
                >
                  {ad.active ? (
                    <Eye size={18} className="text-green-600" />
                  ) : (
                    <EyeOff size={18} className="text-slate-400" />
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => {
                    setEditingId(ad.id)
                    setShowForm(true)
                  }}
                  className="p-2 hover:bg-blue-100 rounded transition"
                >
                  <Edit2 size={18} className="text-blue-600" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => handleDeleteAd(ad.id)}
                  className="p-2 hover:bg-red-100 rounded transition"
                >
                  <Trash2 size={18} className="text-red-600" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {ads.length === 0 && !showForm && (
        <div className="text-center py-12 text-slate-600">
          <p className="mb-4">No ads yet. Create your first advertisement!</p>
        </div>
      )}
    </motion.div>
  )
}
