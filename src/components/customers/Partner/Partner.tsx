'use client'

import { useState } from 'react'
import { UserCheck, UserX, Users, UserPlus, DollarSign } from 'lucide-react'
import { partners } from '@/Dummy-data/customers'
import PageHeader from '@/common/ContentHeader'
import StatsCard from '@/common/StatsCard'
import SearchBar from '@/common/SearchBar'
import Dropdown from '@/common/Dropdown'
import PartnerCard from './Partner-Card'


const PartnerStats = [
    {
        title: "Total Partners",
        value: partners.length,
        icon: <Users className="h-6 w-6 text-blue-500" />, // 👥 group
        color: "blue",
    },
    {
        title: "Active",
        value: partners.filter((p) => p.status === "active").length,
        icon: <UserCheck className="h-6 w-6 text-green-500" />, // ✅ active user
        color: "green",
    },
    {
        title: "Suspended",
        value: partners.filter((p) => p.status === "suspended").length,
        icon: <UserX className="h-6 w-6 text-red-500" />, // ❌ inactive user
        color: "red",
    },
    {
        title: "InActive",
        value: partners.filter((p) => p.status === "inactive").length,
        icon: <UserPlus className="h-6 w-6 text-yellow-500" />, // ⏳ waiting / new
        color: "yellow",
    },
    {
        title: "Total Revenue",
        value: "$107K",
        icon: <DollarSign className="h-6 w-6 text-green-500" />, // 💰 money
        color: "green",
    },
];



export default function PartnerPage() {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedStatus, setSelectedStatus] = useState('all')



    const filteredPartners = partners.filter(partner => {
        const matchesSearch = partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            partner.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            partner.email.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesStatus = selectedStatus === 'all' || partner.status === selectedStatus
        return matchesSearch && matchesStatus
    })






    return (
        <div className="space-y-6">
            {/* Header */}
            <PageHeader title="Partners" subtitle="Manage your business partners and collaborations" />

            {/* Stats Cards */}

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                {PartnerStats.map((item, index) => (
                    <StatsCard key={index} title={item.title} value={item.value} icon={item.icon} color={item.color} />
                ))}
            </div>
            {/* Filters */}

            <div className="flex flex-col sm:flex-row gap-4 text-gray-600">
                <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search partners..." />

                <Dropdown placeholder={selectedStatus === 'all' ? "All Status" : selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)}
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
            {/* Partners Table */}
            <div className="bg-shadedbackground rounded-lg border border-gray-300 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className=" border-b border-gray-300">
                            <tr>
                                {[
                                    { label: "Partner" },
                                    { label: "Company" },
                                    { label: "Status" },
                                    { label: "Projects" },
                                    { label: "Revenue" },
                                    { label: "Actions" },
                                ].map((header, index) => (
                                    <th
                                        key={index}
                                        className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                                    >
                                        {header.label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className=" divide-y divide-gray-200">
                            {filteredPartners.map((partner) => (
                                <PartnerCard key={partner.id} partner={partner} />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}