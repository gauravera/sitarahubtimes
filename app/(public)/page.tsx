// app/(public)/page.tsx
'use client' // <-- THIS IS THE FIX

import { useRouter } from 'next/navigation' // Make sure it's from 'next/navigation'
import PublicNewssite from '@/components/public-newssite'

export default function NewsApp() {
    const router = useRouter()

    return (
        <div className="min-h-screen bg-background text-foreground">
            <PublicNewssite
                onAdminClick={() => router.push('/login')}
            />
        </div>
    )
}