import React from 'react'

export const Card = ({ children, className = '', hover = true }) => {
  return (
    <div 
      className={`
        bg-white rounded-lg shadow-md p-6 
        ${hover ? 'hover:shadow-lg transition-shadow duration-200 cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}

export default Card
