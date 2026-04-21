import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import Card from '../components/common/Card'

const LandingPage = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4">
        <div className="text-2xl font-bold flex items-center gap-2">
          <span>🚀</span>
          FlowSync
        </div>
        <div className="flex gap-4">
          <Button variant="outline" onClick={() => navigate('/login')}>
            Login
          </Button>
          <Button variant="primary" onClick={() => navigate('/signup')}>
            Sign Up
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="px-6 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Your All-in-One Productivity Platform
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Manage tasks, learn new skills, collaborate with teams, and get AI-powered assistance all in one place
        </p>
        <div className="flex gap-4 justify-center">
          <Button 
            variant="primary" 
            size="lg"
            onClick={() => navigate('/signup')}
          >
            Get Started Now
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white bg-opacity-10 backdrop-blur hover:bg-opacity-20">
            <div className="text-4xl mb-4">✓</div>
            <h3 className="text-xl font-bold mb-2">Task Management</h3>
            <p className="opacity-80">Organize and track tasks with Kanban boards and progress indicators</p>
          </Card>

          <Card className="bg-white bg-opacity-10 backdrop-blur hover:bg-opacity-20">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2">Learning System</h3>
            <p className="opacity-80">Enroll in courses and track your learning progress</p>
          </Card>

          <Card className="bg-white bg-opacity-10 backdrop-blur hover:bg-opacity-20">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-bold mb-2">Team Collaboration</h3>
            <p className="opacity-80">Chat and share with your team in real-time</p>
          </Card>

          <Card className="bg-white bg-opacity-10 backdrop-blur hover:bg-opacity-20">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">AI Assistant</h3>
            <p className="opacity-80">Get smart suggestions and AI-powered help</p>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-6 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to boost your productivity?</h2>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-lg font-semibold text-blue-600 shadow-sm transition hover:bg-gray-100"
          onClick={() => navigate('/signup')}
        >
          Join Us
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-black bg-opacity-20 px-6 py-8 text-center border-t border-white border-opacity-20">
        <p className="opacity-70">&copy; 2024 FlowSync. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default LandingPage
