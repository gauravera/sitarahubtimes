'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Lock, Mail } from 'lucide-react'
import { useRouter } from 'next/navigation' // + NEW

// - REMOVE: interface LoginPageProps { onLoginSuccess: () => void }
const VALID_CREDENTIALS = {
    email: 'admin@newshub.com',
    password: 'admin123456',
}

// - REMOVE: export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
export default function LoginPage() { // + NEW
    const router = useRouter() // + NEW
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        await new Promise((resolve) => setTimeout(resolve, 500))

        if (
            email === VALID_CREDENTIALS.email &&
            password === VALID_CREDENTIALS.password
        ) {
            localStorage.setItem('admin_logged_in', 'true')
            router.push('/admin')
        } else {
            setError('Invalid email or password')
            setPassword('')
        }

        setLoading(false)
    }

    // ... (Paste your entire return/JSX for the login page here)
    return (
        <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                {/* Logo Section */}
                <div className="text-center mb-8">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        className="inline-block mb-4"
                    >
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                            <Mail size={32} className="text-white" />
                        </div>
                    </motion.div>
                    <h1 className="text-3xl font-bold text-white mb-2">NewsHub Admin</h1>
                    <p className="text-slate-300">Manage your news and advertisements</p>
                </div>

                {/* Login Form */}
                <motion.form
                    onSubmit={handleLogin}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-xl shadow-2xl p-8 space-y-6"
                >
                    {/* Email Input */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail
                                size={20}
                                className="absolute left-3 top-3 text-slate-400"
                            />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                required
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <Lock
                                size={20}
                                className="absolute left-3 top-3 text-slate-400"
                            />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                required
                            />
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-red-50 border border-red-200 rounded-lg p-3"
                        >
                            <p className="text-red-700 text-sm font-medium">{error}</p>
                        </motion.div>
                    )}

                    {/* Login Button */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-2.5 rounded-lg hover:from-blue-700 hover:to-blue-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Logging in...' : 'Login to Dashboard'}
                    </motion.button>

                    {/* Demo Credentials */}
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                        <p className="text-xs font-semibold text-blue-900 mb-2">
                            Demo Credentials:
                        </p>
                        <p className="text-xs text-blue-800 font-mono mb-1">
                            Email: admin@newshub.com
                        </p>
                        <p className="text-xs text-blue-800 font-mono">
                            Password: admin123456
                        </p>
                    </div>
                </motion.form>
            </motion.div>
        </div>
    )
}