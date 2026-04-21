import React from 'react'

export const MessageCard = ({ message }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border-l-4 border-blue-500 p-4 hover:shadow-md transition">
      <div className="flex items-start gap-3">
        <div className="text-2xl">{message.avatar}</div>
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-gray-800">{message.user}</h3>
            <span className="text-xs text-gray-500">{message.timestamp}</span>
          </div>
          <p className="text-gray-600 text-sm mt-1">{message.message}</p>
          <div className="flex gap-2 mt-2">
            {message.reactions.map((reaction, idx) => (
              <span key={idx} className="text-xs">{reaction}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MessageCard
