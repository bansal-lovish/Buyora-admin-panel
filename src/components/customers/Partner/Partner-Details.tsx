'use client'

import { X, Mail, Phone, MapPin, Calendar, Building, DollarSign, Users, Briefcase } from 'lucide-react'
import ReusableModal from '../../../common/Modal'

interface PartnerDetailsModalProps {
    open: boolean
    onClose: () => void
    partner: any
}

export default function PartnerDetailsModal({ open, onClose, partner }: PartnerDetailsModalProps) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800'
            case 'inactive': return 'bg-red-100 text-red-800'
            case 'pending': return 'bg-yellow-100 text-yellow-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <ReusableModal open={open} onClose={onClose} width={700}>
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-800">
                    Partner Details
                </h2>
                <button onClick={onClose}><X className="w-5 h-5 text-gray-500" /></button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 space-y-6 text-gray-600">

                {/* Profile Section */}
                <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                        <Building className="w-8 h-8 text-gray-600" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900">{partner?.name}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                            <span className={`inline-flex px-2 py-1 capitalize text-xs font-semibold rounded-full ${getStatusColor(partner?.status)}`}>
                                {partner?.status}
                            </span>
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                Partner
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
                                <span className="text-sm">{partner?.email}</span>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Phone className="w-4 h-4 text-gray-400" />
                                <span className="text-sm">{partner?.phone}</span>
                            </div>

                            <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span className="text-sm">{partner?.location}</span>
                            </div>
                        </div>
                    </div>

                    {/* Business Information */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Business Information</h4>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Company:</span>
                                <span className="text-sm font-medium text-gray-900">{partner?.company}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Partner ID:</span>
                                <span className="text-sm font-medium text-gray-900">{partner?.id}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Join Date:</span>
                                <span className="text-sm font-medium text-gray-900">{partner?.joinDate}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Status:</span>
                                <span className={`text-sm font-medium capitalize ${getStatusColor(partner?.status)}`}>
                                    {partner?.status}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Performance Metrics */}
                <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Performance Metrics</h4>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">{partner?.projects}</div>
                            <div className="text-xs text-gray-600">Total Projects</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">{partner?.revenue}</div>
                            <div className="text-xs text-gray-600">Total Revenue</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-purple-600">{partner?.joinDate}</div>
                            <div className="text-xs text-gray-600">Partner Since</div>
                        </div>
                    </div>
                </div>

                {/* Additional Details */}
                <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Partnership Overview</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                            <Briefcase className="w-4 h-4 text-blue-600" />
                            <span className="text-sm text-gray-700">
                                <strong>Company:</strong> {partner?.company}
                            </span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Users className="w-4 h-4 text-blue-600" />
                            <span className="text-sm text-gray-700">
                                <strong>Contact:</strong> {partner?.name}
                            </span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <DollarSign className="w-4 h-4 text-blue-600" />
                            <span className="text-sm text-gray-700">
                                <strong>Revenue:</strong> {partner?.revenue}
                            </span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-blue-600" />
                            <span className="text-sm text-gray-700">
                                <strong>Active Since:</strong> {partner?.joinDate}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </ReusableModal>
    )
}