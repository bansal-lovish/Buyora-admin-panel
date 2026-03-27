'use client'
import { useEffect } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { X, User, UserCheck, UserX } from 'lucide-react'
import ReusableModal from '../../../common/Modal'
import Dropdown from '@/common/Dropdown'

interface EditUserModalProps {
    open: boolean
    onClose: () => void
    userData: any
}

const schema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    phone: Yup.string().required('Phone is required'),
    role: Yup.string().required('Role is required'),
    location: Yup.string().required('Location is required'),
    status: Yup.string().required('Status is required'),
})

export default function EditUserModal({ open, onClose, userData }: EditUserModalProps) {
    console.log("selectedUser", userData)

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            phone: '',
            role: 'partner',
            addressLine1: '',
            addressLine2: '',
            location: '',
            status: 'active',
        },
        validationSchema: schema,
        onSubmit: (values) => {
            onClose()
        },
        enableReinitialize: true,
    })


    // Update form values when userData changes
    useEffect(() => {
        if (userData) {
            formik.setValues({
                name: userData.name || '',
                email: userData.email || '',
                phone: userData.phone || '',
                role: userData.role || 'partner',
                addressLine1: userData.location || '',
                addressLine2: userData.location || '',
                location: userData.location || '',
                status: userData.status || 'active',
            })
        }
    }, [userData])

    return (
        <ReusableModal open={open} onClose={onClose} width={700}>
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-800">
                    Edit User
                </h2>
                <button onClick={onClose}><X className="w-5 h-5 text-gray-500" /></button>
            </div>

            {/* Body */}
            <form onSubmit={formik.handleSubmit} className="px-6 py-5 space-y-5 text-gray-600">

                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Name</label>
                        <input
                            name="name"
                            placeholder="Enter name"
                            onChange={formik.handleChange}
                            value={formik.values.name}
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="label">Email</label>
                        <input
                            name="email"
                            placeholder="Enter Email"
                            onChange={formik.handleChange}
                            value={formik.values.email}
                            className="input"
                        />
                    </div>
                </div>


                {/* Row 2 */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Phone</label>
                        <input
                            name="phone"
                            placeholder="Enter phone"
                            onChange={formik.handleChange}
                            value={formik.values.phone}
                            className="input"
                        />
                    </div>

                    <div>
                        <p className="label">Status</p>
                        <Dropdown placeholder={formik.values.status || "Select Status"} className="w-full"
                            items={[
                                {
                                    label: "Active",
                                    icon: <UserCheck />,
                                    onClick: () => formik.setFieldValue('status', 'active'),
                                },
                                {
                                    label: "Inactive",
                                    icon: <UserX />,
                                    onClick: () => formik.setFieldValue('status', 'inactive'),
                                },
                                {
                                    label: "Suspended",
                                    icon: <UserX />,
                                    onClick: () => formik.setFieldValue('status', 'suspended'),
                                },
                            ]} />
                    </div>

                </div>

                {/* Role and Status Row */}
                <div>
                    <div>
                        <label className="label">Role</label>
                        <Dropdown placeholder={formik.values.role || "Select Role"} className="w-full"
                            items={[
                                {
                                    label: "Partner",
                                    icon: <UserCheck />,
                                    onClick: () => formik.setFieldValue('role', 'partner'),
                                },
                                {
                                    label: "User",
                                    icon: <UserX />,
                                    onClick: () => formik.setFieldValue('role', 'user'),
                                },
                            ]} />

                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Address Line 1 </label>
                        <input
                            name="addressLine1"
                            placeholder="Enter address line 1"
                            onChange={formik.handleChange}
                            value={formik.values.addressLine1}
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="label">Address Line 2</label>
                        <input
                            name="addressLine2"
                            placeholder="Enter address line 2"
                            onChange={formik.handleChange}
                            value={formik.values.addressLine2}
                            className="input"
                        />
                    </div>
                </div>

                {/* Footer */}

                <div className="flex justify-end gap-3 pt-4 border-t">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg"
                    >
                        <User className="w-4 h-4" />
                        Update User
                    </button>

                </div>

            </form>
        </ReusableModal>
    )
}