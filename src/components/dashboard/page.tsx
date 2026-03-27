'use client'

import {
  Users,
  FileText,
  BarChart3,
  Mail,
  TrendingUp,
  TrendingDown,
  Calendar,
  Package
} from 'lucide-react'

export default function DashboardContent() {
  const stats = [
    {
      title: 'Total Users',
      value: '2,543',
      change: '+12%',
      changeType: 'increase',
      icon: Users
    },
    {
      title: 'Total Posts',
      value: '1,234',
      change: '+8%',
      changeType: 'increase',
      icon: FileText
    },
    {
      title: 'Revenue',
      value: '$45,678',
      change: '-3%',
      changeType: 'decrease',
      icon: BarChart3
    },
    {
      title: 'Messages',
      value: '89',
      change: '+15%',
      changeType: 'increase',
      icon: Mail
    }
  ]

  const recentActivity = [
    {
      id: 1,
      user: 'John Doe',
      action: 'created a new post',
      time: '2 minutes ago',
      avatar: 'JD'
    },
    {
      id: 2,
      user: 'Jane Smith',
      action: 'updated user settings',
      time: '15 minutes ago',
      avatar: 'JS'
    },
    {
      id: 3,
      user: 'Bob Johnson',
      action: 'deleted a comment',
      time: '1 hour ago',
      avatar: 'BJ'
    },
    {
      id: 4,
      user: 'Alice Brown',
      action: 'uploaded new files',
      time: '2 hours ago',
      avatar: 'AB'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your admin panel today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-shadedbackground rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    {stat.changeType === 'increase' ? (
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                    )}
                    <span className={`text-sm font-medium ${stat.changeType === 'increase' ? 'text-green-500' : 'text-red-500'
                      }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">from last month</span>
                  </div>
                </div>
                <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-shadedbackground rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-4">
                <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-600">{activity.avatar}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-shadedbackground rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <Users className="h-4 w-4" />
              <span>Add New User</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <FileText className="h-4 w-4" />
              <span>Create Post</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <Package className="h-4 w-4" />
              <span>Upload Files</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <Calendar className="h-4 w-4" />
              <span>Schedule Event</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
