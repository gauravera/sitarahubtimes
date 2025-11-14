'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Save, RotateCcw } from 'lucide-react'
import { getLayoutConfig, saveLayoutConfig } from '@/lib/storage'
import type { LayoutConfig } from '@/types'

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

export default function CustomizationPanel() {
  const [config, setConfig] = useState<LayoutConfig>(defaultConfig)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const savedConfig = getLayoutConfig()
    if (savedConfig) setConfig(savedConfig)
  }, [])

  const handleSave = () => {
    saveLayoutConfig(config)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleReset = () => {
    setConfig(defaultConfig)
    saveLayoutConfig(defaultConfig)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Layout Configuration */}
      <section className="bg-white p-6 rounded border border-slate-200">
        <h3 className="text-xl font-bold mb-6 text-slate-900">Layout</h3>
        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={config.layout.showLeftSidebar}
              onChange={(e) =>
                setConfig({
                  ...config,
                  layout: {
                    ...config.layout,
                    showLeftSidebar: e.target.checked,
                  },
                })
              }
              className="w-5 h-5"
            />
            <span className="font-semibold text-slate-700">Show Left Sidebar</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={config.layout.showRightSidebar}
              onChange={(e) =>
                setConfig({
                  ...config,
                  layout: {
                    ...config.layout,
                    showRightSidebar: e.target.checked,
                  },
                })
              }
              className="w-5 h-5"
            />
            <span className="font-semibold text-slate-700">Show Right Sidebar</span>
          </label>
          {/* Advertisement Configuration */}
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={config.layout.showTopAd}
              onChange={(e) =>
                setConfig({
                  ...config,
                  layout: {
                    ...config.layout,
                    showTopAd: e.target.checked,
                  },
                })
              }
              className="w-5 h-5"
            />
            <span className="font-semibold text-slate-700">Show Top Banner Ad</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={config.layout.showLeftAd}
              onChange={(e) =>
                setConfig({
                  ...config,
                  layout: {
                    ...config.layout,
                    showLeftAd: e.target.checked,
                  },
                })
              }
              className="w-5 h-5"
            />
            <span className="font-semibold text-slate-700">Show Left Sidebar Ad</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={config.layout.showRightAd}
              onChange={(e) =>
                setConfig({
                  ...config,
                  layout: {
                    ...config.layout,
                    showRightAd: e.target.checked,
                  },
                })
              }
              className="w-5 h-5"
            />
            <span className="font-semibold text-slate-700">Show Right Sidebar Ad</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={config.layout.showMiddleAd}
              onChange={(e) =>
                setConfig({
                  ...config,
                  layout: {
                    ...config.layout,
                    showMiddleAd: e.target.checked,
                  },
                })
              }
              className="w-5 h-5"
            />
            <span className="font-semibold text-slate-700">Show Middle Content Ad</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={config.layout.showBottomAd}
              onChange={(e) =>
                setConfig({
                  ...config,
                  layout: {
                    ...config.layout,
                    showBottomAd: e.target.checked,
                  },
                })
              }
              className="w-5 h-5"
            />
            <span className="font-semibold text-slate-700">Show Bottom Banner Ad</span>
          </label>
        </div>
      </section>

      {/* Typography Configuration */}
      <section className="bg-white p-6 rounded border border-slate-200">
        <h3 className="text-xl font-bold mb-6 text-slate-900">Typography</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Heading Font */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-700">
              Heading Font
            </label>
            <select
              value={config.fonts.heading}
              onChange={(e) =>
                setConfig({
                  ...config,
                  fonts: { ...config.fonts, heading: e.target.value },
                })
              }
              className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Georgia, serif</option>
              <option>system-ui, -apple-system, sans-serif</option>
              <option>Courier New, monospace</option>
              <option>Times New Roman, serif</option>
            </select>
          </div>

          {/* Body Font */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-700">
              Body Font
            </label>
            <select
              value={config.fonts.body}
              onChange={(e) =>
                setConfig({
                  ...config,
                  fonts: { ...config.fonts, body: e.target.value },
                })
              }
              className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>system-ui, -apple-system, sans-serif</option>
              <option>Georgia, serif</option>
              <option>Courier New, monospace</option>
              <option>Times New Roman, serif</option>
            </select>
          </div>

          {/* Heading Size */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-700">
              Heading Size: {config.fonts.headingSize}px
            </label>
            <input
              type="range"
              min="20"
              max="48"
              value={config.fonts.headingSize}
              onChange={(e) =>
                setConfig({
                  ...config,
                  fonts: {
                    ...config.fonts,
                    headingSize: parseInt(e.target.value),
                  },
                })
              }
              className="w-full"
            />
          </div>

          {/* Body Size */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-700">
              Body Size: {config.fonts.bodySize}px
            </label>
            <input
              type="range"
              min="12"
              max="24"
              value={config.fonts.bodySize}
              onChange={(e) =>
                setConfig({
                  ...config,
                  fonts: {
                    ...config.fonts,
                    bodySize: parseInt(e.target.value),
                  },
                })
              }
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Color Configuration */}
      <section className="bg-white p-6 rounded border border-slate-200">
        <h3 className="text-xl font-bold mb-6 text-slate-900">Colors</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { key: 'primary', label: 'Primary Color' },
            { key: 'accent', label: 'Accent Color' },
            { key: 'background', label: 'Background Color' },
            { key: 'text', label: 'Text Color' },
            { key: 'secondaryText', label: 'Secondary Text Color' },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="block text-sm font-semibold mb-2 text-slate-700">
                {label}
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={config.colors[key as keyof typeof config.colors]}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      colors: {
                        ...config.colors,
                        [key]: e.target.value,
                      },
                    })
                  }
                  className="w-12 h-12 border border-slate-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={config.colors[key as keyof typeof config.colors]}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      colors: {
                        ...config.colors,
                        [key]: e.target.value,
                      },
                    })
                  }
                  className="flex-1 px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-end">
        <motion.button
          onClick={handleReset}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 px-6 py-3 border border-slate-300 rounded hover:bg-slate-100 font-semibold transition"
        >
          <RotateCcw size={18} />
          Reset to Default
        </motion.button>
        <motion.button
          onClick={handleSave}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold transition"
        >
          <Save size={18} />
          Save Changes
        </motion.button>
      </div>

      {saved && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="bg-green-100 border border-green-300 text-green-700 px-4 py-3 rounded"
        >
          ✓ Configuration saved successfully!
        </motion.div>
      )}
    </motion.div>
  )
}
