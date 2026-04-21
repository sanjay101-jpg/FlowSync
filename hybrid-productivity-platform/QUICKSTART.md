# Hybrid Productivity Platform

## Quick Start Guide

### Prerequisites
- Node.js v14+ and npm
- Git

### Installation

1. **Clone/Navigate to project**
```bash
cd hybrid-productivity-platform
```

2. **Frontend Setup**
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:3000

3. **Backend Setup (in another terminal)**
```bash
cd backend
npm install
npm run dev
```
Server runs on http://localhost:5000

### Default Login
- Use any email/password combination
- Select your role from dropdown (Student, Employee, Manager, Trainer)
- Click Sign In

### Project Highlights
✅ Complete SaaS UI with 8+ pages
✅ Task Management (Kanban + List views)
✅ Learning Management System
✅ Team Collaboration Chat
✅ AI Assistant with Mock Responses
✅ Admin Dashboard with Analytics
✅ Modern Tailwind CSS Design
✅ Responsive Architecture
✅ Mock Data for Testing
✅ Protected Routes & Auth Context

### Features by Role
- **Student**: Tasks, Learning, Collaboration, AI
- **Employee**: Full access to all features
- **Manager/Trainer**: + Admin panel access

### File Structure
```
frontend/src/
  ├── components/
  │   ├── common/         (Button, Card, Modal, Navbar, Sidebar)
  │   ├── dashboard/      (StatCard)
  │   ├── tasks/          (TaskCard, KanbanBoard)
  │   ├── learning/       (CourseCard)
  │   ├── collaboration/  (MessageCard)
  │   ├── ai-assistant/   (ChatMessage)
  │   └── admin/
  ├── pages/              (Landing, Login, Signup, Dashboard, Tasks, Learning, Collaboration, AI, Admin)
  ├── context/            (AuthContext)
  ├── data/               (mockData.js)
  └── styles/             (globals.css)

backend/src/
  └── server.js           (Express API with mock routes)
```

### Next Steps
1. Connect MongoDB for data persistence
2. Implement real authentication with JWT
3. Add real-time features with Socket.io
4. Deploy to hosting (Vercel, Heroku, etc.)
5. Add unit tests

Happy Building! 🚀
