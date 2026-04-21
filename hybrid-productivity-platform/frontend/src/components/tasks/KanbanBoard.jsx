import React from 'react'
import TaskCard from './TaskCard'

export const KanbanBoard = ({ tasks, onEdit, onDelete }) => {
  const columns = ['todo', 'in-progress', 'completed']
  
  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status)
  }

  const columnTitles = {
    todo: '📋 Todo',
    'in-progress': '⚙️ In Progress',
    completed: '✓ Completed',
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map(column => (
        <div key={column} className="bg-gray-50 rounded-lg p-4 min-h-96">
          <h2 className="font-bold text-gray-800 mb-4">{columnTitles[column]}</h2>
          <div className="space-y-3">
            {getTasksByStatus(column).map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default KanbanBoard
