import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar'
import Navbar from '../components/common/Navbar'
import StatCard from '../components/dashboard/StatCard'
import Card from '../components/common/Card'
import { mockDashboardStats, mockTasks } from '../data/mockData'

const DashboardPage = () => {
  const [tasks] = useState(mockTasks)
  const navigate = useNavigate()

  const handleNewTask = () => {
    navigate('/tasks')
  }

  const handleEnrollCourse = () => {
    navigate('/learning')
  }

  const handleStartChat = () => {
    navigate('/collaboration')
  }

  const handleAskAIAssistant = () => {
    navigate('/ai')
  }

  const upcomingTasks = tasks
    .filter(t => t.status !== 'completed')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5)

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back! 👋</h1>
            <p className="text-gray-600 mb-8">Here's what's happening with your projects today.</p>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {mockDashboardStats.map((stat) => (
                <StatCard 
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  icon={stat.icon}
                  color={stat.color}
                />
              ))}
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Upcoming Tasks */}
              <div className="lg:col-span-2">
                <Card>
                  <h2 className="text-xl font-bold text-gray-800 mb-4">📋 Upcoming Tasks</h2>
                  <div className="space-y-3">
                    {upcomingTasks.length > 0 ? (
                      upcomingTasks.map(task => (
                        <div key={task.id} className="border-l-4 border-blue-500 pl-4 py-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-semibold text-gray-800">{task.title}</h3>
                              <p className="text-sm text-gray-600">{task.description}</p>
                            </div>
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              {task.dueDate}
                            </span>
                          </div>
                          <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
                            <div 
                              className="bg-blue-500 h-1.5 rounded-full" 
                              style={{ width: `${task.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500">No upcoming tasks</p>
                    )}
                  </div>
                </Card>
              </div>

              {/* Quick Actions */}
              <div>
                <Card>
                  <h2 className="text-xl font-bold text-gray-800 mb-4">⚡ Quick Actions</h2>
                  <div className="space-y-2">
                    <button
                      onClick={handleNewTask}
                      className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition text-blue-700 font-semibold text-sm"
                    >
                      + New Task
                    </button>
                    <button
                      onClick={handleEnrollCourse}
                      className="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 rounded-lg transition text-green-700 font-semibold text-sm"
                    >
                      📚 Enroll Course
                    </button>
                    <button
                      onClick={handleStartChat}
                      className="w-full text-left px-4 py-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition text-purple-700 font-semibold text-sm"
                    >
                      💬 Start Chat
                    </button>
                    <button
                      onClick={handleAskAIAssistant}
                      className="w-full text-left px-4 py-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition text-orange-700 font-semibold text-sm"
                    >
                      🤖 Ask AI Assistant
                    </button>
                  </div>
                </Card>

                {/* Recent Activity */}
                <Card className="mt-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">📌 Recent Activity</h2>
                  <div className="space-y-3 text-sm">
                    <div className="pb-2 border-b border-gray-200">
                      <p className="text-gray-700"><span className="font-semibold">Task Updated</span></p>
                      <p className="text-gray-500 text-xs">5 minutes ago</p>
                    </div>
                    <div className="pb-2 border-b border-gray-200">
                      <p className="text-gray-700"><span className="font-semibold">Course Started</span></p>
                      <p className="text-gray-500 text-xs">2 hours ago</p>
                    </div>
                    <div>
                      <p className="text-gray-700"><span className="font-semibold">Team Message</span></p>
                      <p className="text-gray-500 text-xs">1 day ago</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardPage
