'use client'

import { useState } from 'react'
import { Search, Plus, Filter, Edit, Trash2, Eye, MoreHorizontal, CreditCard, Calendar, TrendingUp, TrendingDown, DollarSign, Users, Check, X, Clock, AlertCircle } from 'lucide-react'
import StatsCard from '@/common/StatsCard'
import { subscriptions } from '@/Dummy-data/Subscriptions'


export default function SubscriptionPage() {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedPlan, setSelectedPlan] = useState('all')
    const [selectedStatus, setSelectedStatus] = useState('all')
    const [sortBy, setSortBy] = useState('startDate')



    const plans = ['all', 'Basic', 'Standard', 'Premium']
    const statuses = ['all', 'Active', 'Cancelled', 'Expired']

    const filteredAndSortedSubscriptions = subscriptions
        .filter(subscription => {
            const matchesSearch = subscription.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                subscription.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                subscription.plan.toLowerCase().includes(searchTerm.toLowerCase()) ||
                subscription.userId.toLowerCase().includes(searchTerm.toLowerCase())
            const matchesPlan = selectedPlan === 'all' || subscription.plan === selectedPlan
            const matchesStatus = selectedStatus === 'all' || subscription.status === selectedStatus
            return matchesSearch && matchesPlan && matchesStatus
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'userName':
                    return a.userName.localeCompare(b.userName)
                case 'plan':
                    return a.plan.localeCompare(b.plan)
                case 'amount':
                    return b.amount - a.amount
                case 'startDate':
                    return new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
                case 'nextBillingDate':
                    return new Date(a.nextBillingDate).getTime() - new Date(b.nextBillingDate).getTime()
                default:
                    return 0
            }
        })

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800'
            case 'inactive': return 'bg-gray-100 text-gray-800'
            case 'cancelled': return 'bg-red-100 text-red-800'
            case 'expired': return 'bg-orange-100 text-orange-800'
            case 'pending': return 'bg-yellow-100 text-yellow-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'active': return <Check className="h-3 w-3" />
            case 'inactive': return <X className="h-3 w-3" />
            case 'cancelled': return <X className="h-3 w-3" />
            case 'expired': return <Clock className="h-3 w-3" />
            case 'pending': return <AlertCircle className="h-3 w-3" />
            default: return null
        }
    }

    const getPlanColor = (plan: string) => {
        switch (plan) {
            case 'Basic': return 'bg-gray-100 text-gray-800'
            case 'Standard': return 'bg-blue-100 text-blue-800'
            case 'Premium': return 'bg-green-100 text-green-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    const getUsageColor = (current: number, limit: number) => {
        const percentage = (current / limit) * 100
        if (percentage >= 90) return 'text-red-600'
        if (percentage >= 70) return 'text-yellow-600'
        return 'text-green-600'
    }

    const getUsageProgressColor = (current: number, limit: number) => {
        const percentage = (current / limit) * 100
        if (percentage >= 90) return 'bg-red-500'
        if (percentage >= 70) return 'bg-yellow-500'
        return 'bg-green-500'
    }

    return (
        <div className="space-y-6 text-gray-600">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Subscriptions</h1>
                    <p className="text-gray-600 mt-2">Manage user subscriptions and billing</p>
                </div>
                <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors">
                    <Plus className="h-4 w-4" />
                    <span>Add Subscription</span>
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Subscriptions"
                    value={subscriptions.length}
                    icon={<Users className="h-6 w-6 text-primary" />}
                    color='blue'
                />
                <StatsCard
                    title="Active"
                    value={subscriptions.filter(s => s.status === 'active').length}
                    icon={<Check className="h-6 w-6 text-green-600" />}
                    color='gray'
                />
                <StatsCard
                    title="Monthly Revenue"
                    value={`$1,847`}
                    icon={<DollarSign className="h-6 w-6 text-green-600" />}
                    color='green'
                />
                <StatsCard
                    title="Churn Rate"
                    value="12%"
                    icon={<TrendingDown className="h-6 w-6 text-red-600" />}
                    color='red'
                />
            </div>

            {/* Filters */}
            <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                        type="text"
                        placeholder="Search subscriptions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-shadedbackground border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>
                <select
                    value={selectedPlan}
                    onChange={(e) => setSelectedPlan(e.target.value)}
                    className="px-4 py-2 bg-shadedbackground border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                    {plans.map(plan => (
                        <option key={plan} value={plan}>
                            {plan === 'all' ? 'All Plans' : plan}
                        </option>
                    ))}
                </select>
                <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-4 py-2 bg-shadedbackground border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                    {statuses.map(status => (
                        <option key={status} value={status}>
                            {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            {/* Subscriptions Table */}
            <div className="bg-shadedbackground rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="border-b border-white">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    User
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Plan
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Amount
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Billing Cycle
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Next Billing
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredAndSortedSubscriptions.map((subscription) => (
                                <tr key={subscription.id} className="hover:bg-gray-50 border-b border-white">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">{subscription.userName}</div>
                                            <div className="text-sm text-gray-500">{subscription.userEmail}</div>
                                            <div className="text-xs text-gray-400">{subscription.userId}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPlanColor(subscription.plan)}`}>
                                            {subscription.plan}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center space-x-2">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(subscription.status)}`}>
                                                <span className="flex items-center space-x-1">
                                                    {getStatusIcon(subscription.status)}
                                                    <span>{subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}</span>
                                                </span>
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">
                                            {subscription.currency} {subscription.amount}
                                        </div>
                                        <div className="text-xs text-gray-500">{subscription.billingCycle}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900 capitalize">{subscription.billingCycle}</div>
                                        <div className="text-xs text-gray-500">
                                            {subscription.autoRenew ? 'Auto-renew' : 'Manual'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{subscription.nextBillingDate}</div>
                                        <div className="text-xs text-gray-500">
                                            {subscription.paymentMethod}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <div className="relative">
                                            <button
                                                className="p-1 rounded-full hover:bg-gray-100"
                                            >
                                                <MoreHorizontal className="h-4 w-4 text-gray-600" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredAndSortedSubscriptions.length === 0 && (
                    <div className="text-center py-12">
                        <CreditCard className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No subscriptions found</h3>
                        <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                    </div>
                )}
            </div>
        </div>
    )
}