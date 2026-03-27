'use client'

import { X, Mail, Phone, MapPin, UserCheck } from 'lucide-react'
import ReusableModal from '../../../common/Modal'

interface UserDetailsModalProps {
    open: boolean
    onClose: () => void
    user: any
}

export default function UserDetailsModal({ open, onClose, user }: UserDetailsModalProps) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800'
            case 'inactive': return 'bg-gray-100 text-gray-800'
            case 'suspended': return 'bg-red-100 text-red-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    const getRoleColor = (role: string) => {
        switch (role) {
            case 'Admin': return 'bg-purple-100 text-purple-800'
            case 'Manager': return 'bg-blue-100 text-blue-800'
            case 'Customer': return 'bg-green-100 text-green-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <ReusableModal open={open} onClose={onClose} width={700}>
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-800">
                    User Details
                </h2>
                <button onClick={onClose}><X className="w-5 h-5 text-gray-500" /></button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 space-y-6 text-gray-600">

                {/* Profile Section */}
                <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                        <UserCheck className="w-8 h-8 text-gray-600" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900">{user?.name}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                            <span className={`inline-flex px-2 py-1 capitalize text-xs font-semibold rounded-full ${getStatusColor(user?.status)}`}>
                                {user?.status}
                            </span>
                            <span className={`inline-flex px-2 py-1 capitalize text-xs font-semibold rounded-full ${getRoleColor(user?.role)}`}>
                                {user?.role}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Information Grid */}
                <div className="grid grid-cols-2 gap-6">

                    {/* Contact Information */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Contact Information</h4>

                        <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                                <Mail className="w-4 h-4 text-gray-400" />
                                <span className="text-sm">{user?.email}</span>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Phone className="w-4 h-4 text-gray-400" />
                                <span className="text-sm">{user?.phone}</span>
                            </div>

                            <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span className="text-sm">{user?.location}</span>
                            </div>
                        </div>
                    </div>

                    {/* Account Information */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Account Information</h4>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">User ID:</span>
                                <span className="text-sm font-medium text-gray-900">{user?.id}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Join Date:</span>
                                <span className="text-sm font-medium text-gray-900">{user?.joinDate}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Last Active:</span>
                                <span className="text-sm font-medium text-gray-900">{user?.lastActive}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Orders:</span>
                                <span className="text-sm font-medium text-gray-900">{user?.orders}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Total Spent:</span>
                                <span className="text-sm font-medium text-gray-900">{user?.totalSpent}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Summary */}
                <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Quick Stats</h4>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">{user?.orders}</div>
                            <div className="text-xs text-gray-600">Total Orders</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">{user?.totalSpent}</div>
                            <div className="text-xs text-gray-600">Total Spent</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-purple-600">{user?.lastActive}</div>
                            <div className="text-xs text-gray-600">Last Active</div>
                        </div>
                    </div>
                </div>
            </div>
        </ReusableModal>
    )
}