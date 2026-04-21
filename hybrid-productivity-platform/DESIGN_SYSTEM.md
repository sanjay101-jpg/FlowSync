# Architecture & Design System

## Color Palette
- **Primary**: #3b82f6 (Blue)
- **Secondary**: #10b981 (Green)
- **Dark**: #1f2937 (Dark Gray)
- **Light**: #f9fafb (Light Gray)
- **Danger**: #ef4444 (Red)
- **Warning**: #f59e0b (Amber)

## Typography
- **Font Family**: Inter, sans-serif
- **Headings**: Bold, 600-900 weight
- **Body**: Regular, 400-500 weight
- **Small**: 12-14px for secondary text

## Spacing
- Base unit: 8px
- Padding: 8px, 16px, 24px, 32px, 48px
- Gap: 8px, 16px, 24px

## Components
All reusable components are in `src/components/common/`
- Button: Multiple variants (primary, secondary, outline, danger, success)
- Card: Container with shadow and hover effects
- Modal: Dialog for confirmations/forms
- Navbar: Top navigation bar
- Sidebar: Collapsible navigation sidebar

## Pages & Routes
- `/` - Landing Page
- `/login` - Login Page
- `/signup` - Signup Page
- `/dashboard` - Dashboard (Protected)
- `/tasks` - Task Management (Protected)
- `/learning` - Learning Courses (Protected)
- `/collaboration` - Team Chat (Protected)
- `/ai` - AI Assistant (Protected)
- `/admin` - Admin Panel (Protected, Manager/Trainer only)

## State Management
- Auth Context for user authentication
- React Hooks (useState, useContext) for component state
- Mock data in `src/data/mockData.js`

## Responsive Breakpoints
- Mobile: < 768px (single column)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3+ columns)

## Design Principles (Minimal SaaS)
1. **Clean & Simple**: No unnecessary decorations
2. **White Space**: Proper spacing between elements
3. **Consistency**: Uniform sizing, spacing, colors
4. **Hierarchy**: Clear visual hierarchy with typography
5. **Accessibility**: Good contrast ratios, readable fonts
6. **Responsive**: Works on all device sizes
7. **Performance**: Fast load times, optimized assets
