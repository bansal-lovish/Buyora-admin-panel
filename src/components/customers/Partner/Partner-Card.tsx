import { getStatusColor } from '@/common/StatusColor';
import { Edit, Eye, Mail, MapPin, MoreHorizontal, Phone, Trash2 } from 'lucide-react';
import React, { useState } from 'react'
import EditPartnerModal from './Edit-Partner';
import DeleteModal from '@/common/Delete-Modal';
import PartnerDetailsModal from './Partner-Details';
import { ActionDropdown } from '@/common/Dropdown';

const PartnerCard = ({ partner }: { partner: any }) => {
    const [showEditModal, setShowEditModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [showPartnerDetailsModal, setShowPartnerDetailsModal] = useState(false)
    const [partnerToDelete, setPartnerToDelete] = useState<string | null>(null)
    const [selectedPartner, setSelectedPartner] = useState<any | null>(null)
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null)


    return (
        <>
            <tr key={partner.id} className="hover:bg-gray-50 border-b border-gray-300">
                <td className="px-6 py-4 whitespace-nowrap border-b border-gray-300">
                    <div>
                        <div className="text-sm font-medium text-gray-900">{partner.name}</div>
                        <div className="text-sm text-gray-500 flex items-center space-x-2 mt-1">
                            <span className="flex items-center">
                                <Mail className="h-3 w-3 mr-1" />
                                {partner.email}
                            </span>
                        </div>
                        <div className="text-sm text-gray-500 flex items-center space-x-2">
                            <span className="flex items-center">
                                <Phone className="h-3 w-3 mr-1" />
                                {partner.phone}
                            </span>
                        </div>
                    </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border-b border-gray-300">
                    <div>
                        <div className="text-sm font-medium text-gray-900">{partner.company}</div>
                        <div className="text-sm text-gray-500 flex items-center mt-1">
                            <MapPin className="h-3 w-3 mr-1" />
                            {partner.location}
                        </div>
                    </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border-b border-gray-300">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold  capitalize rounded-full ${getStatusColor(partner.status)}`}>
                        {partner.status}
                    </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b border-gray-300">
                    {partner.projects}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600 border-b border-gray-300">
                    {partner.revenue}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border-b border-gray-300">
                    <ActionDropdown
                        actions={[
                            {
                                label: "View Details",
                                icon: <Eye className="h-4 w-4" />,
                                onClick: () => { setShowPartnerDetailsModal(true); setSelectedPartner(partner); },
                                className: "text-blue-600 bg-blue-100 hover:bg-blue-200",
                            },
                            {
                                label: "Edit User",
                                icon: <Edit className="h-4 w-4" />,
                                onClick: () => { setShowEditModal(true); setSelectedPartner(partner) },
                                className: "text-green-600 bg-green-100 hover:bg-green-200",
                            },
                            {
                                label: "Delete User",
                                icon: <Trash2 className="h-4 w-4" />,
                                onClick: () => { setShowDeleteModal(true); setPartnerToDelete(partner.id) },
                                className: "text-red-600 bg-red-100 hover:bg-red-200",
                            },
                        ]}
                    />

                </td>
            </tr>

            <EditPartnerModal
                open={showEditModal}
                onClose={() => { setShowEditModal(false) }}
                partnerData={selectedPartner}
            />
            <DeleteModal
                isOpen={showDeleteModal}
                onClose={() => { setShowDeleteModal(false) }}
                message="Are you sure you want to delete this Partner?"
                onConfirm={() => { }}
                loading={false}
            />
            <PartnerDetailsModal
                open={showPartnerDetailsModal}
                onClose={() => { setShowPartnerDetailsModal(false) }}
                partner={selectedPartner}
            />
        </>
    )
}

export default PartnerCard