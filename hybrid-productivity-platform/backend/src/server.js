const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Basic route
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() })
})

// Task Routes
app.get('/api/tasks', (req, res) => {
  // Mock data
  res.json([
    { id: 1, title: 'Design UI mockups', status: 'completed', priority: 'high' },
    { id: 2, title: 'Implement authentication', status: 'in-progress', priority: 'high' },
  ])
})

// Course Routes
app.get('/api/courses', (req, res) => {
  // Mock data
  res.json([
    { id: 1, title: 'React Fundamentals', progress: 75 },
    { id: 2, title: 'Node.js & Express', progress: 45 },
  ])
})

// User Routes
app.get('/api/users', (req, res) => {
  // Mock data
  res.json([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Student' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Employee' },
  ])
})

// Auth Routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  // Mock authentication
  if (email && password) {
    res.json({
      token: 'mock-jwt-token',
      user: { id: 1, name: email.split('@')[0], email }
    })
  } else {
    res.status(400).json({ error: 'Invalid credentials' })
  }
})

app.post('/api/auth/signup', (req, res) => {
  const { name, email, password } = req.body
  // Mock signup
  if (name && email && password) {
    res.json({
      token: 'mock-jwt-token',
      user: { id: Math.random(), name, email }
    })
  } else {
    res.status(400).json({ error: 'Missing required fields' })
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`✅ Backend server is running on port ${PORT}`)
})
