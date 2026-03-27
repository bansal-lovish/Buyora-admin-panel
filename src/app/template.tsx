'use client'

import Header from '../components/header/page'
import Sidebar from '../components/sidebar/page'
import { usePathname } from 'next/navigation'

export default function Template({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const isAuthRoute = pathname?.startsWith('/auth')

    if (isAuthRoute) {
        return children
    }

    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col bg-backgroundColor">
                <Header />
                <main className="flex-1 p-6 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    )
}