'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Plus, Trash2, Edit2 } from 'lucide-react'
import ArticleForm from './article-form'
import { getSavedArticles, saveArticles } from '@/lib/storage'
import type { Article } from '@/types'

export default function ArticleManagementTab() {
  const [articles, setArticles] = useState<Article[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const saved = getSavedArticles()
    setArticles(saved)
  }, [])

  const handleSaveArticle = (article: Article) => {
    if (editingId) {
      const updated = articles.map((a) => (a.id === editingId ? article : a))
      setArticles(updated)
      saveArticles(updated)
      setEditingId(null)
    } else {
      const newArticles = [...articles, article]
      setArticles(newArticles)
      saveArticles(newArticles)
    }
    setShowForm(false)
  }

  const handleDeleteArticle = (id: string) => {
    const updated = articles.filter((a) => a.id !== id)
    setArticles(updated)
    saveArticles(updated)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Articles</h2>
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
            New Article
          </motion.button>
        )}
      </div>

      {showForm && (
        <ArticleForm
          onSave={handleSaveArticle}
          onCancel={() => {
            setShowForm(false)
            setEditingId(null)
          }}
          initialData={
            editingId ? articles.find((a) => a.id === editingId) : undefined
          }
        />
      )}

      <div className="space-y-4">
        {articles.map((article) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 rounded border border-slate-200 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-900">
                  {article.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2">{article.excerpt}</p>
                <div className="flex gap-4 mt-3 text-xs flex-wrap">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    {article.category}
                  </span>
                  <span className="text-slate-500">{article.date}</span>
                  {article.featured && (
                    <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                      Featured
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-2 ml-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => {
                    setEditingId(article.id)
                    setShowForm(true)
                  }}
                  className="p-2 hover:bg-blue-100 rounded transition"
                >
                  <Edit2 size={18} className="text-blue-600" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => handleDeleteArticle(article.id)}
                  className="p-2 hover:bg-red-100 rounded transition"
                >
                  <Trash2 size={18} className="text-red-600" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {articles.length === 0 && !showForm && (
        <div className="text-center py-12 text-slate-600">
          <p className="mb-4">No articles yet. Create your first one!</p>
        </div>
      )}
    </motion.div>
  )
}
