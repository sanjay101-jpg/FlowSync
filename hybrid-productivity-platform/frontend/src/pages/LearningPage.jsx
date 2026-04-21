import React, { useState } from 'react'
import Sidebar from '../components/common/Sidebar'
import Navbar from '../components/common/Navbar'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import CourseCard from '../components/learning/CourseCard'
import { mockCourses } from '../data/mockData'

const LearningPage = () => {
  const [courses] = useState(mockCourses)
  const [filterCategory, setFilterCategory] = useState('All')

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Design', 'JavaScript']
  
  const filteredCourses = filterCategory === 'All' 
    ? courses 
    : courses.filter(c => c.category === filterCategory)

  const enrolledCourses = courses.filter(c => c.progress > 0)
  const completedCourses = courses.filter(c => c.progress === 100)
  const avgProgress = Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">📚 Learning</h1>
                <p className="text-gray-600 mt-1">Discover and track your courses</p>
              </div>
              <Button variant="primary">
                + Browse Courses
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card>
                <p className="text-sm text-gray-600">Total Courses</p>
                <p className="text-2xl font-bold text-gray-800">{courses.length}</p>
              </Card>
              <Card>
                <p className="text-sm text-gray-600">Enrolled</p>
                <p className="text-2xl font-bold text-blue-600">{enrolledCourses.length}</p>
              </Card>
              <Card>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{completedCourses.length}</p>
              </Card>
              <Card>
                <p className="text-sm text-gray-600">Avg. Progress</p>
                <p className="text-2xl font-bold text-purple-600">{avgProgress}%</p>
              </Card>
            </div>

            {/* Category Filter */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      filterCategory === cat
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-500'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <Card className="text-center py-10">
                <p className="text-gray-600">No courses found in this category</p>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default LearningPage
