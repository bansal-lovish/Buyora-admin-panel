'use client'

import { X, Send } from 'lucide-react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import ReusableModal from '../../common/Modal'

const schema = Yup.object({
    title: Yup.string().required('Required'),
    message: Yup.string().required('Required'),
    recipients: Yup.string().required('Required'),
    scheduleDate: Yup.string().required('Required'),
    scheduleTime: Yup.string().required('Required'),
})

export default function SendNotificationModal({ isOpen, onClose, onSendNotification }: any) {

    const formik = useFormik({
        initialValues: {
            title: '',
            message: '',
            type: 'email',
            recipients: '',
            priority: 'medium',
            scheduleDate: '',
            scheduleTime: '',
        },
        validationSchema: schema,
        onSubmit: (values) => {
            onSendNotification(values)
            onClose()
        }
    })

    return (
        <ReusableModal open={isOpen} onClose={onClose} width={700}>
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-800">
                    Send Notification
                </h2>
                <button onClick={onClose}><X className="w-5 h-5 text-gray-500" /></button>
            </div>

            {/* Body */}
            <form onSubmit={formik.handleSubmit} className="px-6 py-5 space-y-5 text-gray-600">

                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Title</label>
                        <input
                            name="title"
                            placeholder="Enter notification title"
                            onChange={formik.handleChange}
                            value={formik.values.title}
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="label">Type</label>
                        <select
                            name="type"
                            value={formik.values.type}
                            onChange={formik.handleChange}
                            className="input">
                            <option value="">Select Type</option>
                            <option value="email">Email</option>
                            <option value="sms">SMS</option>
                        </select>
                    </div>
                </div>

                {/* Message */}
                <div>
                    <label className="label">Message</label>
                    <textarea
                        name="message"
                        rows={4}
                        placeholder="Enter your message here..."
                        onChange={formik.handleChange}
                        value={formik.values.message}
                        className="input resize-none"
                    />
                </div>
                {/* Row 2 */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Schedule Date</label>
                        <div className="relative">
                            <input
                                type="date"
                                name="scheduleDate"
                                onChange={formik.handleChange}
                                value={formik.values.scheduleDate}
                                className="input pr-10"
                            />

                        </div>
                    </div>

                    <div>
                        <label className="label">Schedule Time</label>
                        <div className="relative">
                            <input
                                type="time"
                                name="scheduleTime"
                                onChange={formik.handleChange}
                                value={formik.values.scheduleTime}
                                className="input pr-10"
                            />

                        </div>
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
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        <Send className="w-4 h-4" />
                        Send Now
                    </button>
                </div>

            </form>
        </ReusableModal>
    )
}