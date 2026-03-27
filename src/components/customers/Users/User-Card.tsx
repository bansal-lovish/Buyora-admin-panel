import React, { useState } from 'react'
import { Edit, Trash2, Eye, Mail, Phone, MapPin } from 'lucide-react'
import UserDetailsModal from './User-Details'
import EditUserModal from './Edit-User'
import DeleteModal from '@/common/Delete-Modal'
import { getStatusColor } from '@/common/StatusColor'
import { ActionDropdown } from '@/common/Dropdown'

const UserCard = ({ user }: { user: any }) => {
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [showUserDetailsModal, setShowUserDetailsModal] = useState(false)
    const [userToDelete, setUserToDelete] = useState<string | null>(null)
    const [selectedUser, setSelectedUser] = useState<any>(null)



    //Integrate the API to delete the USER
    const handleDeleteUser = () => {
        // TODO: Implement delete user logic
        console.log('Deleting user:', userToDelete)
        setShowDeleteModal(false)
        setUserToDelete(null)
    }
    return (
        <>
            <tr key={user.id} className="hover:bg-gray-50 ">
                <td className="px-6 py-4 whitespace-nowrap border-b border-gray-300">
                    <div>
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500 flex items-center space-x-2 mt-1">
                            <span className="flex items-center"><Mail className="h-3 w-3 mr-1" />{user.email}</span>
                        </div>
                        <div className="text-sm text-gray-500 flex items-center space-x-2">
                            <span className="flex items-center"><Phone className="h-3 w-3 mr-1" />{user.phone}</span>
                        </div>
                        <div className="text-sm text-gray-500 flex items-center space-x-2">
                            <span className="flex items-center"><MapPin className="h-3 w-3 mr-1" />{user.location}</span>
                        </div>
                    </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap border-b border-gray-300">
                    <span className={`inline-flex px-2 py-1 capitalize text-xs font-semibold rounded-full ${getStatusColor(user.status)}`}>
                        {user.status}
                    </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b border-gray-300 border-b border-gray-300">
                    {user.orders || 0}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-b border-gray-300">
                    {user.totalSpent}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border-b border-gray-300">
                    {user.lastActive}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 border-b border-gray-300">
                    <ActionDropdown
                        actions={[
                            {
                                label: "View Details",
                                icon: <Eye className="h-4 w-4" />,
                                onClick: () => { setShowUserDetailsModal(true); setSelectedUser(user) },
                                className: "text-blue-600 bg-blue-100 hover:bg-blue-200",
                            },
                            {
                                label: "Edit User",
                                icon: <Edit className="h-4 w-4" />,
                                onClick: () => { setShowEditModal(true); setSelectedUser(user) },
                                className: "text-green-600 bg-green-100 hover:bg-green-200",
                            },
                            {
                                label: "Delete User",
                                icon: <Trash2 className="h-4 w-4" />,
                                onClick: () => { setShowDeleteModal(true); setUserToDelete(user.id) },
                                className: "text-red-600 bg-red-100 hover:bg-red-200",
                            },
                        ]}
                    />
                </td>
            </tr>
            <UserDetailsModal
                open={showUserDetailsModal}
                onClose={() => { setShowUserDetailsModal(false); }}
                user={selectedUser}
            />
            <EditUserModal
                open={showEditModal}
                onClose={() => { setShowEditModal(false); }}
                userData={selectedUser}
            />
            <DeleteModal
                isOpen={showDeleteModal}
                onClose={() => { setShowDeleteModal(false); setUserToDelete(null); }}
                onConfirm={handleDeleteUser}
                message="Are you sure you want to delete this user?"
                loading={false}
            />
        </>
    )
}

export default UserCard