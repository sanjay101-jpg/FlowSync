import React, { useState } from 'react'
import Sidebar from '../components/common/Sidebar'
import Navbar from '../components/common/Navbar'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import ChatMessage from '../components/ai-assistant/ChatMessage'
import { mockAIConversation } from '../data/mockData'

const AIAssistantPage = () => {
  const [conversation, setConversation] = useState(mockAIConversation)
  const [userInput, setUserInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = (messageText) => {
    if (!messageText.trim()) return

    const userMessage = {
      id: conversation.length + 1,
      type: 'user',
      message: messageText,
    }

    setConversation(prev => [...prev, userMessage])
    setUserInput('')
    setIsLoading(true)

    setTimeout(() => {
      const mockAIResponse = {
        id: conversation.length + 2,
        type: 'assistant',
        message: `I understand you're asking about "${messageText}". Here's my suggestion:\n\n✅ Prioritize your most important tasks\n✅ Break complex tasks into smaller steps\n✅ Set realistic deadlines\n✅ Review progress regularly\n\nWould you like more specific advice?`,
      }
      setConversation(prev => [...prev, mockAIResponse])
      setIsLoading(false)
    }, 800)
  }

  const handleSendMessage = () => {
    sendMessage(userInput)
  }

  const handleQuickPrompt = (prompt) => {
    sendMessage(prompt)
  }

  const quickPrompts = [
    '📅 Help with scheduling',
    '💡 Productivity tips',
    '✓ Task organization',
    '🎯 Goal setting',
  ]

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-4xl mx-auto h-full flex flex-col">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">🤖 AI Assistant</h1>
              <p className="text-gray-600 mt-1">Get intelligent suggestions and help with your productivity</p>
            </div>

            {/* Quick Chat */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleQuickPrompt(prompt)}
                    className="px-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 text-sm font-medium transition"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Container */}
            <div className="flex-1 bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6">
                {conversation.length === 0 ? (
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-4">🤖</div>
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">Start a Conversation</h2>
                      <p className="text-gray-600">Ask me anything about productivity, task management, or goal setting</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {conversation.map(msg => (
                      <ChatMessage key={msg.id} message={msg} />
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-100"></div>
                            <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-200"></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="bg-gray-50 border-t border-gray-200 p-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask me anything..."
                    disabled={isLoading}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                  />
                  <Button 
                    variant="primary"
                    onClick={handleSendMessage}
                    disabled={isLoading}
                  >
                    Send
                  </Button>
                </div>
              </div>
            </div>

            {/* Info Card */}
            <Card className="mt-6">
              <h3 className="font-bold text-gray-800 mb-2">💡 About the AI Assistant</h3>
              <p className="text-gray-600 text-sm">
                The AI assistant helps you with productivity tips, task organization, goal setting, and more. 
                It uses mock responses for demonstration purposes.
              </p>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}

export default AIAssistantPage
