# Component Documentation

## Common Components

### Button
Reusable button component with multiple variants.

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'danger' | 'success' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `className`: Additional CSS classes
- Standard HTML button props

**Usage:**
```jsx
import Button from './components/common/Button'

<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

### Card
Container component for content with shadow and hover effects.

**Props:**
- `children`: Card content
- `className`: Additional CSS classes
- `hover`: Enable/disable hover effect (default: true)

**Usage:**
```jsx
import Card from './components/common/Card'

<Card>
  <h3>Title</h3>
  <p>Content here</p>
</Card>
```

### Modal
Dialog component for confirmations and forms.

**Props:**
- `isOpen`: Boolean to show/hide modal
- `title`: Modal title
- `children`: Modal content
- `onClose`: Close callback
- `onConfirm`: Confirm callback
- `confirmText`: Confirm button text (default: 'Confirm')
- `cancelText`: Cancel button text (default: 'Cancel')

**Usage:**
```jsx
import Modal from './components/common/Modal'

<Modal
  isOpen={isOpen}
  title="Confirm Action"
  onClose={handleClose}
  onConfirm={handleConfirm}
>
  <p>Are you sure?</p>
</Modal>
```

### Navbar
Top navigation bar with user menu.

**Usage:**
```jsx
import Navbar from './components/common/Navbar'

<Navbar />
```

### Sidebar
Collapsible navigation sidebar.

**Usage:**
```jsx
import Sidebar from './components/common/Sidebar'

<Sidebar />
```

## Feature Components

### StatCard
Display statistics with icon and label.

**Props:**
- `label`: Stat label
- `value`: Stat value
- `icon`: Emoji or icon
- `color`: Color variant (blue, yellow, green, purple)

### TaskCard
Display individual task with actions.

**Props:**
- `task`: Task object
- `onEdit`: Edit callback
- `onDelete`: Delete callback

### KanbanBoard
Three-column kanban board for task management.

**Props:**
- `tasks`: Array of tasks
- `onEdit`: Edit callback
- `onDelete`: Delete callback

### CourseCard
Display course with progress bar.

**Props:**
- `course`: Course object

### ChatMessage
Individual chat message.

**Props:**
- `message`: Message object with type, content

### MessageCard
Team message with reactions.

**Props:**
- `message`: Message object

## Hooks

### useAuth
Access authentication state and functions.

**Usage:**
```jsx
import { useAuth } from '../context/AuthContext'

const { user, isAuthenticated, login, logout } = useAuth()
```

## Data Structure

### Task
```js
{
  id: number,
  title: string,
  description: string,
  status: 'todo' | 'in-progress' | 'completed',
  priority: 'low' | 'medium' | 'high',
  dueDate: string (YYYY-MM-DD),
  assignee: string,
  progress: number (0-100)
}
```

### Course
```js
{
  id: number,
  title: string,
  instructor: string,
  progress: number (0-100),
  lessons: number,
  completedLessons: number,
  image: string (emoji),
  category: string
}
```

### User
```js
{
  id: number,
  name: string,
  email: string,
  role: 'Student' | 'Employee' | 'Manager' | 'Trainer',
  joinDate: string,
  status: 'active' | 'inactive'
}
```

## Best Practices

1. **Props Drilling**: Use Context API for global state
2. **Component Reusability**: Keep components modular
3. **Naming**: Use clear, descriptive names
4. **Comments**: Document complex logic
5. **Testing**: Test components with different props
6. **Performance**: Memoize expensive components
7. **Accessibility**: Use semantic HTML and ARIA labels
