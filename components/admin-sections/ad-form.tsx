'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { X, Upload } from 'lucide-react'
import type { Ad } from '@/types'

interface AdFormProps {
  onSave: (ad: Ad) => void
  onCancel: () => void
  initialData?: Ad
}

export default function AdForm({ onSave, onCancel, initialData }: AdFormProps) {
  const [formData, setFormData] = useState<Ad>(
    initialData || {
      id: Date.now().toString(),
      title: '',
      imageUrl: '',
      videoUrl: '',
      link: '',
      position: 'top-banner',
      aspectRatio: '5:2',
      active: true,
      createdAt: new Date().toISOString(),
    }
  )

  const aspectRatioDimensions = {
    '5:2': { width: 600, height: 240 },
    '1:1': { width: 300, height: 300 },
    custom: { width: 300, height: 300 },
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.title && formData.imageUrl && formData.link) {
      onSave(formData)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-slate-200 rounded-lg p-6 mb-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold">
          {initialData ? 'Edit Advertisement' : 'New Advertisement'}
        </h3>
        <button
          onClick={onCancel}
          className="p-1 hover:bg-slate-100 rounded transition"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold mb-2">Ad Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            placeholder="Enter ad title"
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-sm font-semibold mb-2">Image URL</label>
          <input
            type="url"
            value={formData.imageUrl}
            onChange={(e) =>
              setFormData({ ...formData, imageUrl: e.target.value })
            }
            placeholder="https://example.com/image.jpg"
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          {formData.imageUrl && (
            <div className="mt-2 w-32 h-32 rounded bg-slate-100 overflow-hidden">
              <img
                src={formData.imageUrl || "/placeholder.svg"}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).src =
                    '/generic-advertisement.png'
                }}
              />
            </div>
          )}
        </div>

        {/* Video URL (Optional) */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Video URL (Optional)
          </label>
          <input
            type="url"
            value={formData.videoUrl}
            onChange={(e) =>
              setFormData({ ...formData, videoUrl: e.target.value })
            }
            placeholder="https://example.com/video.mp4"
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Link */}
        <div>
          <label className="block text-sm font-semibold mb-2">Link URL</label>
          <input
            type="url"
            value={formData.link}
            onChange={(e) =>
              setFormData({ ...formData, link: e.target.value })
            }
            placeholder="https://example.com"
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Position */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Ad Position
          </label>
          <select
            value={formData.position}
            onChange={(e) =>
              setFormData({
                ...formData,
                position: e.target.value as Ad['position'],
              })
            }
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="top-banner">Top Banner</option>
            <option value="left-sidebar">Left Sidebar</option>
            <option value="right-sidebar">Right Sidebar</option>
            <option value="middle">Middle Content</option>
            <option value="bottom">Bottom Banner</option>
          </select>
        </div>

        {/* Aspect Ratio */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Aspect Ratio
          </label>
          <select
            value={formData.aspectRatio}
            onChange={(e) =>
              setFormData({
                ...formData,
                aspectRatio: e.target.value as Ad['aspectRatio'],
              })
            }
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="5:2">5:2 (Widescreen)</option>
            <option value="1:1">1:1 (Square)</option>
            <option value="custom">Custom Dimensions</option>
          </select>
        </div>

        {/* Custom Dimensions */}
        {formData.aspectRatio === 'custom' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Width (px)
              </label>
              <input
                type="number"
                value={formData.width || 300}
                onChange={(e) =>
                  setFormData({ ...formData, width: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">
                Height (px)
              </label>
              <input
                type="number"
                value={formData.height || 300}
                onChange={(e) =>
                  setFormData({ ...formData, height: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            type="submit"
            className="flex-1 bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
          >
            {initialData ? 'Update Ad' : 'Create Ad'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            type="button"
            onClick={onCancel}
            className="flex-1 bg-slate-200 text-slate-900 font-semibold py-2 rounded hover:bg-slate-300 transition"
          >
            Cancel
          </motion.button>
        </div>
      </form>
    </motion.div>
  )
}
