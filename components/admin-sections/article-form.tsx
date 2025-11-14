'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Save, X } from 'lucide-react'
import type { Article } from '@/types'

interface ArticleFormProps {
  onSave: (article: Article) => void
  onCancel: () => void
  initialData?: Article
}

export default function ArticleForm({
  onSave,
  onCancel,
  initialData,
}: ArticleFormProps) {
  const [formData, setFormData] = useState<Article>(
    initialData || {
      id: Date.now().toString(),
      title: '',
      excerpt: '',
      content: '',
      category: 'News',
      image: '/news-collage.png',
      date: new Date().toLocaleString(),
      featured: false,
    }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded border border-slate-200 mb-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Title */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-2 text-slate-700">
            Title
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter article title"
          />
        </div>

        {/* Excerpt */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-2 text-slate-700">
            Excerpt
          </label>
          <textarea
            required
            value={formData.excerpt}
            onChange={(e) =>
              setFormData({ ...formData, excerpt: e.target.value })
            }
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={2}
            placeholder="Brief summary of the article"
          />
        </div>

        {/* Content */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-2 text-slate-700">
            Full Content
          </label>
          <textarea
            required
            value={formData.content}
            onChange={(e) =>
              setFormData({ ...formData, content: e.target.value })
            }
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={4}
            placeholder="Full article content"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700">
            Category
          </label>
          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>News</option>
            <option>Business</option>
            <option>Technology</option>
            <option>Health</option>
            <option>Sports</option>
            <option>Environment</option>
          </select>
        </div>

        {/* Featured */}
        <div className="flex items-end">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.featured}
              onChange={(e) =>
                setFormData({ ...formData, featured: e.target.checked })
              }
              className="w-4 h-4"
            />
            <span className="text-sm font-semibold text-slate-700">
              Featured Article
            </span>
          </label>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6 justify-end">
        <motion.button
          type="button"
          onClick={onCancel}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded hover:bg-slate-100 transition"
        >
          <X size={18} />
          Cancel
        </motion.button>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          <Save size={18} />
          Save Article
        </motion.button>
      </div>
    </motion.form>
  )
}
