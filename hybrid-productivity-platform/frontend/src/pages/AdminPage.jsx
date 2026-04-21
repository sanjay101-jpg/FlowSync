import React, { useState } from 'react'
import Sidebar from '../components/common/Sidebar'
import Navbar from '../components/common/Navbar'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import { mockUsers, mockAnalytics } from '../data/mockData'

const AdminPage = () => {
  const [users] = useState(mockUsers)
  const [selectedTab, setSelectedTab] = useState('overview')

  const SimpleChart = ({ data, label }) => {
    const maxValue = Math.max(...data.map(d => d.value))
    return (
      <div className="space-y-2">
        {data.map(item => (
          <div key={item.day || item.source}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-700 font-medium">{item.day || item.source}</span>
              <span className="text-gray-600">{item.value || item.active}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${((item.value || item.active) / maxValue) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">⚙️ Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage users and view analytics</p>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-2 mb-6 border-b border-gray-200">
              <button
                onClick={() => setSelectedTab('overview')}
                className={`px-6 py-3 font-semibold transition border-b-2 ${
                  selectedTab === 'overview'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                📊 Overview
              </button>
              <button
                onClick={() => setSelectedTab('users')}
                className={`px-6 py-3 font-semibold transition border-b-2 ${
                  selectedTab === 'users'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                👥 Users
              </button>
              <button
                onClick={() => setSelectedTab('analytics')}
                className={`px-6 py-3 font-semibold transition border-b-2 ${
                  selectedTab === 'analytics'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                📈 Analytics
              </button>
            </div>

            {/* Overview Tab */}
            {selectedTab === 'overview' && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
                  <Card>
                    <p className="text-sm text-gray-600">Total Users</p>
                    <p className="text-3xl font-bold text-gray-800">{mockAnalytics.totalUsers}</p>
                  </Card>
                  <Card>
                    <p className="text-sm text-gray-600">Active Users</p>
                    <p className="text-3xl font-bold text-green-600">{mockAnalytics.activeUsers}</p>
                  </Card>
                  <Card>
                    <p className="text-sm text-gray-600">Tasks Completed</p>
                    <p className="text-3xl font-bold text-blue-600">{mockAnalytics.tasksCompleted}</p>
                  </Card>
                  <Card>
                    <p className="text-sm text-gray-600">Courses Enrolled</p>
                    <p className="text-3xl font-bold text-purple-600">{mockAnalytics.coursesEnrolled}</p>
                  </Card>
                  <Card>
                    <p className="text-sm text-gray-600">Monthly Growth</p>
                    <p className="text-3xl font-bold text-orange-600">+{mockAnalytics.monthlyGrowth}%</p>
                  </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <h3 className="text-lg font-bold text-gray-800 mb-4">📊 Weekly Active Users</h3>
                    <SimpleChart data={mockAnalytics.weeklyActive} />
                  </Card>

                  <Card>
                    <h3 className="text-lg font-bold text-gray-800 mb-4">🎯 User Sources</h3>
                    <SimpleChart data={mockAnalytics.userSources} />
                  </Card>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {selectedTab === 'users' && (
              <Card>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-gray-800">Manage Users</h3>
                  <Button variant="primary" size="sm">
                    + Add User
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-gray-200 bg-gray-50">
                      <tr>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Role</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Join Date</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(user => (
                        <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-gray-800 font-medium">{user.name}</td>
                          <td className="py-3 px-4 text-gray-600">{user.email}</td>
                          <td className="py-3 px-4">
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                              {user.role}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-600 text-sm">{user.joinDate}</td>
                          <td className="py-3 px-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              user.status === 'active'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 flex gap-2">
                            <button className="text-blue-600 hover:text-blue-800 text-sm font-semibold">Edit</button>
                            <button className="text-red-600 hover:text-red-800 text-sm font-semibold">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {/* Analytics Tab */}
            {selectedTab === 'analytics' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">📈 Weekly Activity</h3>
                  <SimpleChart data={mockAnalytics.weeklyActive} />
                </Card>

                <Card>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">🔍 User Acquisition</h3>
                  <SimpleChart data={mockAnalytics.userSources} />
                </Card>

                <Card>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">📊 Key Metrics</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Avg. Completion Rate</span>
                      <span className="text-2xl font-bold text-blue-600">{mockAnalytics.averageCompletion}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Active User Ratio</span>
                      <span className="text-2xl font-bold text-green-600">
                        {Math.round((mockAnalytics.activeUsers / mockAnalytics.totalUsers) * 100)}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Monthly Growth</span>
                      <span className="text-2xl font-bold text-orange-600">+{mockAnalytics.monthlyGrowth}%</span>
                    </div>
                  </div>
                </Card>

                <Card>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">🎯 Goals</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">User Growth Target (1000)</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '24.5%' }}></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{mockAnalytics.totalUsers}/1000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Active User Target (250)</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75.6%' }}></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{mockAnalytics.activeUsers}/250</p>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default AdminPage
