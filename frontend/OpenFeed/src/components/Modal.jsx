import React from 'react'

const Modal = ({children, onClose}) => {
  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
        onClick={onClose}
        >

        <dialog
          open
          className="relative bg-white rounded-xl shadow-2xl w-11/12 max-w-md p-6 animate-fadeIn"
          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition"
          >
            ✖
          </button>
          {children}
        </dialog>
      </div>

    </>
  )
}

export default Modal