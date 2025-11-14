'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Menu, LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

// We should also add a check here to boot unauth'd users
// For now, this is the layout from your old page.tsx
export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const router = useRouter()

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar Navigation */}
            <motion.div
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                className={`${sidebarOpen ? 'w-64' : 'w-20'
                    } bg-slate-900 text-white transition-all duration-300 border-r border-slate-700 flex flex-col`}
            >
                <div className="p-6 border-b border-slate-700">
                    <div className="flex items-center justify-between">
                        {sidebarOpen && (
                            <h1 className="text-xl font-bold">NewsHub Admin</h1>
                        )}
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 hover:bg-slate-800 rounded transition"
                        >
                            <Menu size={20} />
                        </button>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2"></nav>

                <button
                    onClick={() => {
                        localStorage.removeItem('admin_logged_in')
                        router.push('/') // Go to public homepage
                    }}
                    className="m-4 p-3 bg-red-600 hover:bg-red-700 rounded flex items-center gap-2 justify-center transition"
                >
                    <LogOut size={20} />
                    {sidebarOpen && <span>Exit Admin</span>}
                </button>
            </motion.div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto">
                {children} {/* <-- This is where the page.tsx content will go */}
            </div>
        </div>
    )
}