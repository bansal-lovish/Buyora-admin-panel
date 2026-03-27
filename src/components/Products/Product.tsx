'use client'

import { useState } from 'react'
import { Search, Plus, Filter, Edit, Trash2, Eye, MoreHorizontal, Package, TrendingUp, TrendingDown, Star, DollarSign } from 'lucide-react'

interface Product {
    id: string
    name: string
    category: string
    price: number
    stock: number
    status: 'active' | 'inactive' | 'out-of-stock'
    rating: number
    reviews: number
    sales: number
    revenue: string
    image: string
    sku: string
    createdAt: string
}

export default function ProductsPage() {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [selectedStatus, setSelectedStatus] = useState('all')
    const [sortBy, setSortBy] = useState('name')

    const products: Product[] = [
        {
            id: '1',
            name: 'Premium Wireless Headphones',
            category: 'Electronics',
            price: 299.99,
            stock: 45,
            status: 'active',
            rating: 4.5,
            reviews: 234,
            sales: 189,
            revenue: '$56,698',
            image: '/api/placeholder/150/150',
            sku: 'PRM-WH-001',
            createdAt: '2024-01-15'
        },
        {
            id: '2',
            name: 'Smart Watch Pro',
            category: 'Electronics',
            price: 449.99,
            stock: 12,
            status: 'active',
            rating: 4.2,
            reviews: 156,
            sales: 89,
            revenue: '$40,049',
            image: '/api/placeholder/150/150',
            sku: 'SMP-WT-002',
            createdAt: '2024-02-20'
        },
        {
            id: '3',
            name: 'Organic Coffee Beans',
            category: 'Food & Beverage',
            price: 24.99,
            stock: 0,
            status: 'out-of-stock',
            rating: 4.8,
            reviews: 412,
            sales: 567,
            revenue: '$14,174',
            image: '/api/placeholder/150/150',
            sku: 'ORG-CF-003',
            createdAt: '2023-12-05'
        },
        {
            id: '4',
            name: 'Yoga Mat Premium',
            category: 'Sports & Fitness',
            price: 79.99,
            stock: 8,
            status: 'active',
            rating: 4.6,
            reviews: 89,
            sales: 234,
            revenue: '$18,718',
            image: '/api/placeholder/150/150',
            sku: 'YOG-YM-004',
            createdAt: '2024-03-01'
        },
        {
            id: '5',
            name: 'Vintage Leather Jacket',
            category: 'Fashion',
            price: 189.99,
            stock: 3,
            status: 'inactive',
            rating: 4.3,
            reviews: 67,
            sales: 45,
            revenue: '$8,550',
            image: '/api/placeholder/150/150',
            sku: 'VIN-LJ-005',
            createdAt: '2023-11-15'
        }
    ]

    const categories = ['all', 'Electronics', 'Food & Beverage', 'Sports & Fitness', 'Fashion', 'Home & Garden']

    const filteredAndSortedProducts = products
        .filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.category.toLowerCase().includes(searchTerm.toLowerCase())
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
            const matchesStatus = selectedStatus === 'all' || product.status === selectedStatus
            return matchesSearch && matchesCategory && matchesStatus
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name)
                case 'price':
                    return a.price - b.price
                case 'stock':
                    return a.stock - b.stock
                case 'sales':
                    return b.sales - a.sales
                case 'rating':
                    return b.rating - a.rating
                default:
                    return 0
            }
        })

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800'
            case 'inactive': return 'bg-gray-100 text-gray-800'
            case 'out-of-stock': return 'bg-red-100 text-red-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    const getStockColor = (stock: number) => {
        if (stock === 0) return 'text-red-600'
        if (stock < 10) return 'text-yellow-600'
        return 'text-green-600'
    }

    const renderStars = (rating: number) => {
        const fullStars = Math.floor(rating)
        const hasHalfStar = rating % 1 !== 0

        return (
            <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`h-4 w-4 ${i < fullStars
                            ? 'text-yellow-400 fill-current'
                            : i === fullStars && hasHalfStar
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                    />
                ))}
                <span className="ml-1 text-sm text-gray-600">({rating})</span>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Products</h1>
                    <p className="text-gray-600 mt-2">Manage your product inventory and listings</p>
                </div>
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Plus className="h-4 w-4" />
                    <span>Add Product</span>
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Total Products</p>
                            <p className="text-2xl font-bold text-gray-900 mt-2">{products.length}</p>
                        </div>
                        <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
                            <Package className="h-6 w-6 text-blue-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Active</p>
                            <p className="text-2xl font-bold text-green-600 mt-2">
                                {products.filter(p => p.status === 'active').length}
                            </p>
                        </div>
                        <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
                            <TrendingUp className="h-6 w-6 text-green-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Low Stock</p>
                            <p className="text-2xl font-bold text-yellow-600 mt-2">
                                {products.filter(p => p.stock < 10 && p.stock > 0).length}
                            </p>
                        </div>
                        <div className="h-12 w-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                            <Package className="h-6 w-6 text-yellow-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                            <p className="text-2xl font-bold text-gray-900 mt-2">$138.2K</p>
                        </div>
                        <div className="h-12 w-12 bg-purple-50 rounded-lg flex items-center justify-center">
                            <DollarSign className="h-6 w-6 text-purple-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {categories.map(category => (
                        <option key={category} value={category}>
                            {category === 'all' ? 'All Categories' : category}
                        </option>
                    ))}
                </select>
                <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="out-of-stock">Out of Stock</option>
                </select>
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="name">Sort by Name</option>
                    <option value="price">Sort by Price</option>
                    <option value="stock">Sort by Stock</option>
                    <option value="sales">Sort by Sales</option>
                    <option value="rating">Sort by Rating</option>
                </select>
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Filter className="h-4 w-4" />
                    <span>More Filters</span>
                </button>
            </div>

            {/* Products Grid */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
                    {filteredAndSortedProducts.map((product) => (
                        <div key={product.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                            {/* Product Image */}
                            <div className="aspect-square bg-gray-100 relative">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Package className="h-16 w-16 text-gray-400" />
                                </div>
                                <div className="absolute top-2 right-2">
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(product.status)}`}>
                                        {product.status}
                                    </span>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex-1">
                                        <h3 className="text-sm font-semibold text-gray-900 truncate">{product.name}</h3>
                                        <p className="text-xs text-gray-500">{product.sku}</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <p className="text-xs text-gray-600">{product.category}</p>

                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold text-gray-900">${product.price}</span>
                                        <span className={`text-sm font-medium ${getStockColor(product.stock)}`}>
                                            {product.stock} in stock
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        {renderStars(product.rating)}
                                        <span className="text-xs text-gray-500">({product.reviews} reviews)</span>
                                    </div>

                                    <div className="flex items-center justify-between text-xs text-gray-600">
                                        <span>{product.sales} sold</span>
                                        <span>{product.revenue}</span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                                    <div className="flex items-center space-x-2">
                                        <button className="p-1 text-blue-600 hover:text-blue-900 rounded">
                                            <Eye className="h-4 w-4" />
                                        </button>
                                        <button className="p-1 text-gray-600 hover:text-gray-900 rounded">
                                            <Edit className="h-4 w-4" />
                                        </button>
                                        <button className="p-1 text-red-600 hover:text-red-900 rounded">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <button className="p-1 text-gray-600 hover:text-gray-900 rounded">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredAndSortedProducts.length === 0 && (
                    <div className="text-center py-12">
                        <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                        <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                    </div>
                )}
            </div>
        </div>
    )
}