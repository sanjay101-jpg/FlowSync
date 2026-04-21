import React from 'react'

export const ChatMessage = ({ message }) => {
  const isUser = message.type === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div 
        className={`
          max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg
          ${isUser 
            ? 'bg-blue-600 text-white' 
            : 'bg-gray-200 text-gray-800'
          }
        `}
      >
        <p className="text-sm whitespace-pre-wrap">{message.message}</p>
      </div>
    </div>
  )
}

export default ChatMessage
