import React from 'react'
import Button from '../common/Button'

export const CourseCard = ({ course }) => {
  const progressPercent = (course.completedLessons / course.lessons) * 100

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-24 flex items-center justify-center text-4xl">
        {course.image}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800">{course.title}</h3>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
            {course.category}
          </span>
        </div>

        <p className="text-sm text-gray-600 mb-3">by {course.instructor}</p>

        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progress</span>
            <span>{course.completedLessons}/{course.lessons} lessons</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        <p className="text-sm font-semibold text-gray-800 mb-3">{course.progress}% Complete</p>

        <Button variant="primary" size="sm" className="w-full">
          {course.progress === 100 ? 'Completed' : 'Continue Learning'}
        </Button>
      </div>
    </div>
  )
}

export default CourseCard
