'use client'

import { useState } from 'react'
import { Bell, Menu, Search, User } from 'lucide-react'

export default function Header() {
    const [isSearchOpen, setIsSearchOpen] = useState(false)

    return (
        <header className="border-b border-gray-200 px-6 py-4 bg-backgroundColor">
            <div className="flex items-center justify-between">
                {/* Left side - Menu and Search */}
                <div className="flex items-center space-x-4">
                    <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <Menu className="h-5 w-5 text-gray-600" />
                    </button>

                    <div className="relative">
                        {isSearchOpen ? (
                            <div className="flex items-center">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="w-64 px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    autoFocus
                                />
                                <button
                                    onClick={() => setIsSearchOpen(false)}
                                    className="absolute right-2 p-1 hover:bg-gray-100 rounded"
                                >
                                    ×
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <Search className="h-5 w-5 text-gray-600" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Right side - Notifications and User */}
                <div className="flex items-center space-x-4">
                    {/* Notifications */}
                    <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <Bell className="h-5 w-5 text-gray-600" />
                        <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                    </button>

                    {/* User Profile */}
                    <div className="flex items-center space-x-3">
                        <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">John Doe</p>
                            <p className="text-xs text-gray-500">Administrator</p>
                        </div>
                        <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                            <User className="h-4 w-4 text-white" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}