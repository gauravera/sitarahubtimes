'use client'


import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import ArticleManagementTab from '@/components/admin-sections/article-management-tab'
import AdManagementTab from '@/components/admin-sections/ad-management-tab'
import CustomizationPanel from '@/components/admin-sections/customization-panel'


type ActiveTab = 'articles' | 'ads' | 'customize'
export default function AdminPage() {
    const [activeTab, setActiveTab] = useState<ActiveTab>('articles')

    return (
        <div className="p-8">
            {/* Tab Navigation */}
            <div className="flex gap-4 mb-8 border-b border-slate-200 overflow-x-auto">
                {(['articles', 'ads', 'customize'] as const).map((tab) => (
                    <motion.button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-3 px-4 font-semibold transition whitespace-nowrap ${activeTab === tab
                                ? 'border-b-2 border-blue-600 text-blue-600'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                        whileHover={{ y: -2 }}
                    >
                        {tab === 'articles' && 'Articles'}
                        {tab === 'ads' && 'Advertisements'}
                        {tab === 'customize' && 'Customization'}
                    </motion.button>
                ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'articles' && <ArticleManagementTab />}
            {activeTab === 'ads' && <AdManagementTab />}
            {activeTab === 'customize' && <CustomizationPanel />}
        </div>
    )
}