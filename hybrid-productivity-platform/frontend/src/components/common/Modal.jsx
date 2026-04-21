import React from 'react'
import Button from './Button'

export const Modal = ({ isOpen, title, children, onClose, onConfirm, confirmText = 'Confirm', cancelText = 'Cancel' }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4">
        <div className="border-b border-gray-200 p-4">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
        </div>
        
        <div className="p-4 max-h-96 overflow-y-auto">
          {children}
        </div>
        
        <div className="border-t border-gray-200 p-4 flex gap-2 justify-end">
          <Button variant="secondary" onClick={onClose}>
            {cancelText}
          </Button>
          {onConfirm && (
            <Button variant="primary" onClick={onConfirm}>
              {confirmText}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Modal
