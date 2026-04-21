# Hybrid Productivity Platform

A modern, full-stack SaaS application combining task management, learning, collaboration, and AI assistance in one integrated platform.

## 🎯 Features

### Core Features
- **Task Management**: Create, edit, delete, and organize tasks with status tracking and progress indicators
- **Kanban Board**: Visualize tasks in different statuses (Todo, In Progress, Completed)
- **Learning System**: Enroll in courses and track learning progress
- **Team Collaboration**: Chat with team members in shared workspaces
- **AI Assistant**: Get intelligent suggestions and productivity tips
- **Admin Dashboard**: User management and analytics

### User Roles
- **Student**: Can manage tasks, enroll in courses, collaborate with peers
- **Employee**: Full access to all features for work management
- **Manager**: Additional admin capabilities for team oversight
- **Trainer**: Can manage courses and training materials

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool (fast dev server and optimized builds)
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Client-side routing
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database (optional - using mock data by default)
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
hybrid-productivity-platform/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/          # Reusable components (Button, Card, Modal, etc.)
│   │   │   ├── dashboard/       # Dashboard-specific components
│   │   │   ├── tasks/           # Task management components
│   │   │   ├── learning/        # Learning/courses components
│   │   │   ├── collaboration/   # Chat/messaging components
│   │   │   ├── ai-assistant/    # AI chat components
│   │   │   └── admin/           # Admin panel components
│   │   ├── pages/               # Page components (routes)
│   │   ├── context/             # React Context (auth state)
│   │   ├── data/                # Mock data
│   │   ├── styles/              # Global styles
│   │   ├── App.jsx              # Main app component with routing
│   │   └── main.jsx             # Entry point
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
└── backend/
    ├── src/
    │   ├── routes/              # API routes
    │   ├── controllers/         # Request handlers
    │   ├── models/              # Database models
    │   └── server.js            # Express server setup
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Setup

#### 1. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

#### 2. Backend Setup (Optional)

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm run dev
```

The backend API will be available at `http://localhost:5000`

## 📖 Usage Guide

### Login/Signup
1. Visit the landing page (`http://localhost:3000`)
2. Click "Sign Up" or "Login"
3. Enter credentials (email, password, name)
4. Select your role (Student, Employee, Manager, Trainer)
5. Access the dashboard

Demo credentials:
- Email: any email (demo@example.com)
- Password: any password
- Role: Select from dropdown

### Features Walkthrough

#### Dashboard
- View key metrics (active tasks, pending tasks, courses, completion rate)
- Quick access to create new tasks or enroll in courses
- Recent activity feed

#### Tasks
- **Kanban View**: Drag-and-drop organization (Todo, In Progress, Completed)
- **List View**: Table view with sorting and filtering
- Create, edit, and delete tasks
- Set priority, due dates, and track progress

#### Learning
- Browse available courses
- Filter by category
- Track course progress with visual indicators
- Enroll in new courses

#### Collaboration
- Join team channels
- Send and receive messages
- React to messages with emojis
- View team member details

#### AI Assistant
- Ask questions about productivity
- Get intelligent suggestions
- Organize tasks with AI help
- Chat-based interface

#### Admin Panel (Manager/Trainer only)
- View user management
- Analytics dashboard
- User activity metrics
- Weekly activity charts
- Goal tracking

## 🎨 UI/UX Highlights

- **Modern Design**: Clean, minimal SaaS aesthetic with Tailwind CSS
- **Responsive Layout**: Desktop-first, fully responsive design
- **Smooth Interactions**: Hover effects, transitions, and animations
- **Intuitive Navigation**: Sidebar + top navbar for easy access
- **Dark Sidebar**: Modern dark sidebar with collapsible option
- **Card-Based Layout**: Organized content in reusable cards
- **Visual Feedback**: Progress bars, status badges, and color-coded priorities

## 🔐 Authentication

- **Client-side Auth**: Uses React Context for state management
- **Local Storage**: User data persisted across sessions
- **Protected Routes**: Routes require authentication
- **Role-based Access**: Admin features only for designated roles

## 🧪 Mock Data

All features use mock data for demonstration:
- Tasks, courses, users, and messages are pre-configured
- AI assistant provides simulated responses
- Analytics show sample data
- No database connection required for basic functionality

## 🚀 Next Steps/Enhancements

To convert to a production app:
1. Connect MongoDB database
2. Implement JWT-based authentication
3. Create proper backend controllers and models
4. Add input validation and error handling
5. Implement real-time features with WebSockets
6. Add testing (Jest, React Testing Library)
7. Set up CI/CD pipeline

## 📝 Components Reference

### Common Components
- **Button**: Customizable button with variants (primary, secondary, outline, danger, success)
- **Card**: Reusable card container with shadows and hover effects
- **Modal**: Dialog component for confirmations and forms
- **Navbar**: Top navigation with user menu
- **Sidebar**: Collapsible sidebar navigation

### Page Components
- **LandingPage**: Hero section with features overview
- **LoginPage**: User authentication
- **SignupPage**: New account creation
- **DashboardPage**: Main dashboard with stats
- **TasksPage**: Task management with Kanban/List views
- **LearningPage**: Course browsing and enrollment
- **CollaborationPage**: Team chat interface
- **AIAssistantPage**: AI chat interface
- **AdminPage**: User management and analytics

## 🎯 API Endpoints (Backend)

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses/enroll` - Enroll in course

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user details
- `PUT /api/users/:id` - Update user

### System
- `GET /api/health` - Server health check

## 🤝 Contributing

To extend this project:
1. Create new components in appropriate folders
2. Follow the existing code structure and naming conventions
3. Use Tailwind CSS for styling
4. Keep components modular and reusable
5. Test thoroughly before committing

## 📄 License

This project is open source and available under the MIT License.

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Router Documentation](https://reactrouter.com)
- [Express.js Documentation](https://expressjs.com)

---

**Happy Coding! 🚀**
