import React from 'react'

export const StatCard = ({ label, value, icon, color = 'blue' }) => {
  const colorStyles = {
    blue: 'bg-blue-100 text-blue-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
        </div>
        <div className={`w-14 h-14 rounded-lg flex items-center justify-center text-2xl ${colorStyles[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}

export default StatCard
