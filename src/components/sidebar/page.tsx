'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
    Home,
    Users,
    Settings,
    FileText,
    BarChart3,
    Mail,
    Calendar,
    Package,
    Shield,
    HelpCircle,
    Bell,
    ChevronDown,
    ChevronRight,
    CreditCard
} from 'lucide-react'
import Image from 'next/image'
import MainLogo from "../../../Main-Logo.png"

interface MenuItem {
    id: string
    label: string
    icon: any
    href?: string
    children?: MenuItem[]
}

export default function Sidebar() {
    const [expandedItems, setExpandedItems] = useState<string[]>(['customers'])
    const [activeItem, setActiveItem] = useState('dashboard')
    const router = useRouter()

    const menuItems: MenuItem[] = [
        {
            id: 'dashboard',
            label: 'Dashboard',
            icon: Home,
            href: '/'
        },
        {
            id: 'customers',
            label: 'Customers',
            icon: Users,
            children: [
                { id: 'users', label: 'Users', icon: Users, href: '/customers/users' },
                { id: 'partner', label: 'Partner', icon: Shield, href: '/customers/partner' }
            ]
        },
        {
            id: 'products',
            label: 'Products',
            icon: FileText,
            href: '/products'
        },
        {
            id: 'notifications',
            label: 'Notifications',
            icon: Mail,
            href: '/notifications'
        },
        // {
        //     id: 'settings',
        //     label: 'Settings',
        //     icon: Settings,
        //     children: [
        //         { id: 'general', label: 'General', icon: Settings, href: '/settings/general' },
        //         { id: 'security', label: 'Security', icon: Shield, href: '/settings/security' }
        //     ]
        // },
        {
            id: 'help',
            label: 'Help & Support',
            icon: HelpCircle,
            href: '/help'
        },
        {
            id: 'Subscriptions',
            label: 'Subscriptions',
            icon: CreditCard,
            href: '/subscriptions'
        },
        {
            id: 'SubscriptionsManagement',
            label: 'Subscriptions Management',
            icon: CreditCard,
            href: '/subscription-management'
        }
    ]

    const toggleExpanded = (itemId: string) => {
        setExpandedItems(prev =>
            prev.includes(itemId)
                ? prev.filter(id => id !== itemId)
                : [...prev, itemId]
        )
    }

    const handleItemClick = (item: MenuItem) => {
        if (item.children) {
            toggleExpanded(item.id)
        } else {
            setActiveItem(item.id)
            if (item.href) {
                router.push(item.href)
            }
        }
    }

    const renderMenuItem = (item: MenuItem, level: number = 0) => {
        const isExpanded = expandedItems.includes(item.id)
        const isActive = activeItem === item.id
        const hasChildren = item.children && item.children.length > 0
        const Icon = item.icon

        return (
            <div key={item.id}>
                <button
                    onClick={() => handleItemClick(item)}
                    className={`w-full flex items-center justify-between px-4 py-3 m-1 text-sm transition-colors ${isActive
                        ? 'bg-primary text-white rounded-xl'
                        : 'text-gray-700 hover:bg-primary rounded-xl hover:text-white'
                        }`}
                    style={{ paddingLeft: `${level * 16 + 16}px` }}
                >
                    <div className="flex items-center space-x-3">
                        <Icon className="h-4 w-4" />
                        <span className="font-medium">{item.label}</span>
                    </div>
                    {hasChildren && (
                        <div className="ml-2">
                            {isExpanded ? (
                                <ChevronDown className="h-4 w-4" />
                            ) : (
                                <ChevronRight className="h-4 w-4" />
                            )}
                        </div>
                    )}
                </button>

                {hasChildren && isExpanded && (
                    <div className="bg-backgroundColor">
                        {item.children!.map(child => renderMenuItem(child, level + 1))}
                    </div>
                )}
            </div>
        )
    }

    return (
        <aside className="w-64 border-r border-gray-200 h-screen overflow-y-auto bg-backgroundColor pr-2">
            {/* Logo */}
            <div className=" rounded-lg flex items-center justify-center py-3 border-b">
                <Image src={MainLogo} alt="Logo" width={120} height={120} />
            </div>
            {/* Navigation */}
            <nav className="py-4 bg-backgroundColor">
                {menuItems.map(item => renderMenuItem(item))}
            </nav>
        </aside>
    )
}