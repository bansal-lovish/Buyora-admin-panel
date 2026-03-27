'use client'

import { useState } from 'react'
import { UserCheck, UserX, Users, UserPlus, DollarSign } from 'lucide-react'
import { users } from '@/Dummy-data/customers'
import StatsCard from '@/common/StatsCard'
import UserCard from './User-Card'
import Dropdown from '@/common/Dropdown'
import PageHeader from '@/common/ContentHeader'
import SearchBar from '@/common/SearchBar'


const statsData = [
    {
        title: "Total Users",
        value: users.length,
        icon: <Users className="h-6 w-6 text-blue-500" />,
        color: "blue",
    },
    {
        title: "Active",
        value: users.filter(u => u.status === "active").length,
        icon: <UserCheck className="h-6 w-6 text-green-500" />,
        color: "green",
    },
    {
        title: "Suspended",
        value: users.filter(u => u.status === "suspended").length,
        icon: <UserX className="h-6 w-6 text-red-500" />,
        color: "red",
    },
    {
        title: "Inactive",
        value: users.filter(u => u.status === "inactive").length,
        icon: <UserPlus className="h-6 w-6 text-yellow-500" />,
        color: "yellow",
    },

    {
        title: "Total Revenue",
        value: "8.5K",
        icon: <DollarSign className="h-6 w-6 text-green-500" />,
        color: "green",
    },
];

export default function UsersPage() {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedStatus, setSelectedStatus] = useState('all')
    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.role.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus
        return matchesSearch && matchesStatus
    })

    return (
        <div className="space-y-6">
            {/* Header */}
            <PageHeader title="Users" subtitle="Manage user accounts and permissions" />
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                {statsData.map((item, index) => (
                    <StatsCard key={index} title={item.title} value={item.value} icon={item.icon} color={item.color} />
                ))}
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 text-gray-600">
                <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search users..." />

                <Dropdown placeholder="All Status"
                    items={[
                        {
                            label: "All",
                            icon: <UserCheck />,
                            onClick: () => setSelectedStatus('all'),
                        },
                        {
                            label: "Active",
                            icon: <UserCheck />,
                            onClick: () => setSelectedStatus('active'),
                        },
                        {
                            label: "Inactive",
                            icon: <UserX />,
                            onClick: () => setSelectedStatus('inactive'),
                        },
                        {
                            label: "Suspended",
                            icon: <UserX />,
                            onClick: () => setSelectedStatus('suspended'),
                        },
                    ]} />
            </div>

            {/* Users Table */}
            <div className="bg-shadedbackground rounded-lg border border-gray-300 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="border-b border-gray-300">
                            <tr>
                                {["User", "Status", "Orders", "Total Spent", "Last Active", "Actions"].map((header, index) => (
                                    <th
                                        key={index}
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        {header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredUsers.map((user) => (
                                <UserCard key={user.id} user={user} />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}