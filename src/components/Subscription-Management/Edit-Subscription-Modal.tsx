'use client'

import React, { useState, useEffect } from 'react'
import { Save, DollarSign, Users, HardDrive, Headphones, X } from 'lucide-react'
import ReusableModal from '@/common/Modal'

interface SubscriptionPlan {
    id: string
    name: string
    price: number
    currency: string
    billingCycle: 'monthly' | 'yearly' | 'quarterly'
    features: string[]
    maxUsers?: number
    maxProjects?: number
    storageLimit?: string
    supportLevel: 'basic' | 'priority' | '24/7'
    isActive: boolean
    stripePriceId?: string
    createdAt: string
    subscribersCount: number
    revenue: number
}

interface EditSubscriptionModalProps {
    isOpen: boolean
    onClose: () => void
    plan: SubscriptionPlan | null
}

const EditSubscriptionModal: React.FC<EditSubscriptionModalProps> = ({ isOpen, onClose, plan }) => {
    const [formData, setFormData] = useState({
        name: '',
        price: 0,
        currency: 'USD',
        billingCycle: 'monthly' as 'monthly' | 'yearly' | 'quarterly',
        features: [''],
        maxUsers: 1,
        maxProjects: 1,
        storageLimit: '1GB',
        supportLevel: 'basic' as 'basic' | 'priority' | '24/7',
        isActive: true,
        stripePriceId: ''
    })

    useEffect(() => {
        if (plan) {
            setFormData({
                name: plan.name,
                price: plan.price,
                currency: plan.currency,
                billingCycle: plan.billingCycle,
                features: plan.features.length > 0 ? plan.features : [''],
                maxUsers: plan.maxUsers || 1,
                maxProjects: plan.maxProjects || 1,
                storageLimit: plan.storageLimit || '1GB',
                supportLevel: plan.supportLevel,
                isActive: plan.isActive,
                stripePriceId: plan.stripePriceId || ''
            })
        }
    }, [plan])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!plan) return

        const validFeatures = formData.features.filter(f => f.trim() !== '')
        const updatedPlan: SubscriptionPlan = {
            ...plan,
            name: formData.name,
            price: formData.price,
            currency: formData.currency,
            billingCycle: formData.billingCycle,
            features: validFeatures,
            maxUsers: formData.maxUsers,
            maxProjects: formData.maxProjects,
            storageLimit: formData.storageLimit,
            supportLevel: formData.supportLevel,
            isActive: formData.isActive,
            stripePriceId: formData.stripePriceId
        }

        // onUpdatePlan(updatedPlan)
        onClose()
    }

    const addFeature = () => {
        setFormData(prev => ({
            ...prev,
            features: [...prev.features, '']
        }))
    }

    const updateFeature = (index: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            features: prev.features.map((f, i) => i === index ? value : f)
        }))
    }

    const removeFeature = (index: number) => {
        setFormData(prev => ({
            ...prev,
            features: prev.features.filter((_, i) => i !== index)
        }))
    }

    if (!isOpen || !plan) return null

    return (
        <ReusableModal
            open={isOpen}
            onClose={onClose}
            width={700}
        >
            <form onSubmit={handleSubmit} className="space-y-6 p-5 text-gray-600 overflow-y-auto">
                {/* Basic Information */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-primary" />
                        Basic Information
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Plan Name
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                placeholder="e.g., Professional Plan"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Currency
                            </label>
                            <select
                                value={formData.currency}
                                onChange={(e) => setFormData(prev => ({ ...prev, currency: e.target.value }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                            >
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                                <option value="GBP">GBP</option>
                                <option value="INR">INR</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Price
                            </label>
                            <input
                                type="number"
                                required
                                min="0"
                                step="0.01"
                                value={formData.price}
                                onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                placeholder="29.99"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Billing Cycle
                            </label>
                            <select
                                value={formData.billingCycle}
                                onChange={(e) => setFormData(prev => ({ ...prev, billingCycle: e.target.value as any }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                            >
                                <option value="monthly">Monthly</option>
                                <option value="quarterly">Quarterly</option>
                                <option value="yearly">Yearly</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Resource Limits */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        Resource Limits
                    </h3>

                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Max Users
                            </label>
                            <input
                                type="number"
                                min="1"
                                value={formData.maxUsers}
                                onChange={(e) => setFormData(prev => ({ ...prev, maxUsers: parseInt(e.target.value) }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Max Projects
                            </label>
                            <input
                                type="number"
                                min="1"
                                value={formData.maxProjects}
                                onChange={(e) => setFormData(prev => ({ ...prev, maxProjects: parseInt(e.target.value) }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Storage Limit
                            </label>
                            <input
                                type="text"
                                value={formData.storageLimit}
                                onChange={(e) => setFormData(prev => ({ ...prev, storageLimit: e.target.value }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                placeholder="10GB"
                            />
                        </div>
                    </div>
                </div>

                {/* Support */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        <Headphones className="h-5 w-5 text-primary" />
                        Support Level
                    </h3>

                    <select
                        value={formData.supportLevel}
                        onChange={(e) => setFormData(prev => ({ ...prev, supportLevel: e.target.value as any }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                    >
                        <option value="basic">Basic Support</option>
                        <option value="priority">Priority Support</option>
                        <option value="24/7">24/7 Support</option>
                    </select>
                </div>

                {/* Features */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Features</h3>

                    {formData.features.map((feature, index) => (
                        <div key={index} className="flex gap-2">
                            <input
                                type="text"
                                value={feature}
                                onChange={(e) => updateFeature(index, e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                                placeholder="Enter a feature"
                            />
                            {formData.features.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeFeature(index)}
                                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            )}
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addFeature}
                        className="mt-2 px-4 py-2 text-primary hover:bg-primary hover:text-white rounded-lg border border-primary transition-colors"
                    >
                        Add Feature
                    </button>
                </div>

                {/* Advanced Settings */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Advanced Settings</h3>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Stripe Price ID (Optional)
                        </label>
                        <input
                            type="text"
                            value={formData.stripePriceId}
                            onChange={(e) => setFormData(prev => ({ ...prev, stripePriceId: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                            placeholder="price_1234567890"
                        />
                    </div>

                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="isActive"
                            checked={formData.isActive}
                            onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                            className="mr-2 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                        />
                        <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                            Plan is active and available for new subscriptions
                        </label>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                    <div className="text-sm text-gray-500">
                        <p>Current subscribers: {plan.subscribersCount}</p>
                        <p>Monthly revenue: ${plan.revenue.toFixed(2)}</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                        >
                            <Save className="h-4 w-4" />
                            Save Changes
                        </button>
                    </div>
                </div>
            </form>
        </ReusableModal>
    )
}

export default EditSubscriptionModal
