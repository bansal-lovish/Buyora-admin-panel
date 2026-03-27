export const getStatusColor = (status: string) => {
    switch (status) {
        case 'active': return 'bg-green-100 text-green-800 border border-green-200'
        case 'inactive': return 'bg-yellow-100 text-yellow-800 border border-yellow-200'
        case 'suspended': return 'bg-red-100 text-red-800 border border-red-200'
        default: return 'bg-gray-100 text-gray-800 border border-gray-200'
    }
}