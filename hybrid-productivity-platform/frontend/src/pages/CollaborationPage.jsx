import React, { useState } from 'react'
import Sidebar from '../components/common/Sidebar'
import Navbar from '../components/common/Navbar'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import MessageCard from '../components/collaboration/MessageCard'
import { mockMessages } from '../data/mockData'

const CollaborationPage = () => {
  const [messages, setMessages] = useState(mockMessages)
  const [newMessage, setNewMessage] = useState('')
  const [selectedTeam, setSelectedTeam] = useState('General')

  const teams = [
    { name: 'General', icon: '💬', members: 12 },
    { name: 'Frontend Team', icon: '🎨', members: 5 },
    { name: 'Backend Team', icon: '⚙️', members: 4 },
    { name: 'Design Team', icon: '🎭', members: 3 },
    { name: 'Project Leads', icon: '👥', members: 2 },
  ]

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: messages.length + 1,
        user: 'You',
        avatar: '👤',
        message: newMessage,
        timestamp: 'Now',
        reactions: [],
      }
      setMessages([...messages, message])
      setNewMessage('')
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 overflow-auto">
          <div className="flex h-full">
            {/* Sidebar - Teams */}
            <div className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Teams</h2>
              <div className="space-y-2">
                {teams.map(team => (
                  <button
                    key={team.name}
                    onClick={() => setSelectedTeam(team.name)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition ${
                      selectedTeam === team.name
                        ? 'bg-blue-100 border-l-4 border-blue-600'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{team.icon}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{team.name}</p>
                        <p className="text-xs text-gray-500">{team.members} members</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <Button variant="primary" className="w-full" size="sm">
                  + New Team
                </Button>
              </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
              {/* Chat Header */}
              <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">💬 {selectedTeam}</h2>
                  <p className="text-sm text-gray-600">Team collaboration space</p>
                </div>
                <Button variant="secondary" size="sm">
                  📋 Settings
                </Button>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
                <div className="max-w-4xl mx-auto space-y-4">
                  {messages.map(message => (
                    <MessageCard key={message.id} message={message} />
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="bg-white border-t border-gray-200 p-6">
                <div className="max-w-4xl mx-auto flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Message #general..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Button 
                    variant="primary"
                    onClick={handleSendMessage}
                  >
                    Send
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default CollaborationPage
