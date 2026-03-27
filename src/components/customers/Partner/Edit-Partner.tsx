'use client'

import { useState, useEffect } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { X, Mail, Phone, MapPin, User, Shield, Building, Calendar } from 'lucide-react'
import ReusableModal from '../../../common/Modal'

interface EditPartnerModalProps {
    open: boolean
    onClose: () => void
    partnerData: any
}

const schema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    phone: Yup.string().required('Phone is required'),
    company: Yup.string().required('Company is required'),
    role: Yup.string().required('Role is required'),
    location: Yup.string().required('Location is required'),
    status: Yup.string().required('Status is required'),
    joinDate: Yup.string().required('Join Date is required'),
    partnershipType: Yup.string().required('Partnership Type is required'),
    revenue: Yup.string().required('Revenue is required'),
})

export default function EditPartnerModal({ open, onClose, partnerData }: EditPartnerModalProps) {
    console.log("selectedPartner", partnerData)

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            phone: '',
            company: '',
            role: 'partner',
            location: '',
            status: 'active',
            joinDate: '',
            partnershipType: 'standard',
            revenue: '',
            contactPerson: '',
            addressLine1: '',
            addressLine2: '',
            notes: '',
        },
        validationSchema: schema,
        onSubmit: (values) => {
            console.log('Updated partner:', values)
            onClose()
        },
        enableReinitialize: true,
    })

    // Update form values when partnerData changes
    useEffect(() => {
        if (partnerData) {
            formik.setValues({
                name: partnerData.name || '',
                email: partnerData.email || '',
                phone: partnerData.phone || '',
                company: partnerData.company || '',
                role: partnerData.role || 'partner',
                location: partnerData.location || '',
                status: partnerData.status || 'active',
                joinDate: partnerData.joinDate || '',
                partnershipType: partnerData.partnershipType || 'standard',
                revenue: partnerData.revenue || '',
                contactPerson: partnerData.contactPerson || '',
                addressLine1: partnerData.addressLine1 || '',
                addressLine2: partnerData.addressLine2 || '',
                notes: partnerData.notes || '',
            })
        }
    }, [partnerData])

    return (
        <ReusableModal open={open} onClose={onClose} width={800}>
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-800">
                    Edit Partner
                </h2>
                <button onClick={onClose}><X className="w-5 h-5 text-gray-500" /></button>
            </div>

            {/* Body */}
            <form onSubmit={formik.handleSubmit} className="px-6 py-5 space-y-5 text-gray-600">

                {/* Row 1 - Basic Info */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Partner Name</label>
                        <input
                            name="name"
                            placeholder="Enter partner name"
                            onChange={formik.handleChange}
                            value={formik.values.name}
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="label">Email</label>
                        <input
                            name="email"
                            placeholder="Enter email address"
                            onChange={formik.handleChange}
                            value={formik.values.email}
                            className="input"
                        />
                    </div>

                </div>

                {/* Row 2 - Contact Info */}
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <label className="label">Company</label>
                        <input
                            name="company"
                            placeholder="Enter company name"
                            onChange={formik.handleChange}
                            value={formik.values.company}
                            className="input"
                        />
                    </div>
                </div>

                {/* Row 3 - Status and Role */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Phone</label>
                        <input
                            name="phone"
                            placeholder="Enter phone number"
                            onChange={formik.handleChange}
                            value={formik.values.phone}
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="label">Status</label>
                        <select
                            name="status"
                            value={formik.values.status}
                            onChange={formik.handleChange}
                            className="input">
                            <option value="">Select Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="suspended">Suspended</option>
                        </select>
                    </div>
                </div>

                {/* Row 4 - Location and Join Date */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Location</label>
                        <input
                            name="location"
                            placeholder="Enter location"
                            onChange={formik.handleChange}
                            value={formik.values.location}
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="label">Contact Person</label>
                        <input
                            name="contactPerson"
                            placeholder="Enter contact person"
                            onChange={formik.handleChange}
                            value={formik.values.contactPerson}
                            className="input"
                        />
                    </div>
                </div>

                {/* Row 6 - Address */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Address Line 1</label>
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
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80"
                    >
                        Update Partner
                    </button>
                </div>

            </form>
        </ReusableModal>
    )
}