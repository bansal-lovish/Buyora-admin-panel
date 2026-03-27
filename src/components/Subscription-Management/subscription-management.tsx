'use client'
import React from 'react'
import { Plus, Edit2, Trash2, Users, DollarSign, Check, Settings } from 'lucide-react'
import StatsCard from '@/common/StatsCard'
import { Subscription } from '@/Dummy-data/Subscriptions'
import DeleteModal from '@/common/Delete-Modal'
import EditSubscriptionModal from './Edit-Subscription-Modal'


export default function SubscriptionManagement() {

    const [deleteModalOpen, setDeleteModalOpen] = React.useState(false)
    const [editModalOpen, setEditModalOpen] = React.useState(false)
    const [selectedPlan, setSelectedPlan] = React.useState(null)

    const totalRevenue = Subscription.reduce((sum, plan) => sum + plan.revenue, 0)
    const totalSubscribers = Subscription.reduce((sum, plan) => sum + plan.subscribersCount, 0)
    const activePlans = Subscription.filter(plan => plan.isActive).length

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Subscription Management</h1>
                    <p className="text-gray-600 mt-1">Create and manage subscription plans for your users</p>
                </div>
                <button
                    // onClick={() => setIsCreateModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                    <Plus className="h-5 w-5" />
                    Create Plan
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Plans"
                    value={Subscription.length}
                    icon={<Settings className="h-6 w-6 text-blue-600" />}
                    color='blue'
                />
                <StatsCard
                    title="Active Plans"
                    value={activePlans}
                    icon={<Check className="h-6 w-6 text-green-600" />}
                    color='green'
                />
                <StatsCard
                    title="Total Subscribers"
                    value={totalSubscribers}
                    icon={<Users className="h-6 w-6 text-purple-600" />}
                    color='purple'
                />
                <StatsCard
                    title="Monthly Revenue"
                    value={totalRevenue.toFixed(2)}
                    icon={<DollarSign className="h-6 w-6 text-yellow-500" />}
                    color='yellow'
                />
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Subscription.map(plan => (
                    <div key={plan.id} className="bg-shadedbackground text-gray-500 rounded-xl shadow-sm overflow-hidden">
                        <div className={`h-2 ${plan.isActive ? 'bg-green-500' : 'bg-gray-400'}`} />

                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                                    <div className="flex items-baseline gap-1 mt-1">
                                        <span className="text-3xl font-bold text-primary">${plan.price}</span>
                                        <span className="text-gray-600">/{plan.billingCycle}</span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => {
                                            setSelectedPlan(plan as any)
                                            setEditModalOpen(true)
                                        }}
                                        className="p-2 text-blue-600 bg-blue-50 rounded-lg transition-colors"
                                    >
                                        <Edit2 className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={() => {
                                            setSelectedPlan(plan.id as any)
                                            setDeleteModalOpen(true)
                                        }}
                                        className="p-2 text-red-600 bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">Status</span>
                                    <button
                                        // onClick={() => handleToggleStatus(plan.id)}
                                        className={`px-2 py-1 rounded-full text-xs font-medium ${plan.isActive
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-gray-100 text-gray-800'
                                            }`}
                                    >
                                        {plan.isActive ? 'Active' : 'Inactive'}
                                    </button>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">Subscribers</span>
                                    <span className="font-medium">{plan.subscribersCount}</span>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">Revenue</span>
                                    <span className="font-medium">${plan.revenue.toFixed(2)}</span>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">Support</span>
                                    <span className="font-medium capitalize">{plan.supportLevel}</span>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-200">
                                <p className="text-sm font-medium text-gray-700 mb-2">Key Features:</p>
                                <ul className="space-y-1">
                                    {plan.features.slice(0, 3).map((feature, index) => (
                                        <li key={index} className="text-xs text-gray-600 flex items-center gap-1">
                                            <Check className="h-3 w-3 text-green-500" />
                                            {feature}
                                        </li>
                                    ))}
                                    {plan.features.length > 3 && (
                                        <li className="text-xs text-gray-500">
                                            +{plan.features.length - 3} more features
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {Subscription.length === 0 && (
                <div className="text-center py-12">
                    <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <Settings className="h-12 w-12 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No subscription plans yet</h3>
                    <p className="text-gray-600 mb-4">Create your first subscription plan to get started</p>
                    <button
                        // onClick={() => setIsCreateModalOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                    >
                        <Plus className="h-5 w-5" />
                        Create Your First Plan
                    </button>
                </div>
            )}

            <DeleteModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={() => { }}
                message='Are you sure you want to delete this subscription plan?'
                loading={false}
            />


            <EditSubscriptionModal
                isOpen={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                plan={selectedPlan}
            />
        </div>
    )
}