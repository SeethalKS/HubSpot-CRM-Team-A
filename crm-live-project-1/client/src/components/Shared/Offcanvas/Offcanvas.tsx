import React from 'react';
interface ModalProps {
  isOpen: boolean; // isOpen is a boolean
  onClose: () => void; // onClose is a function that takes no arguments and returns nothing
  title: string; // title is a string
  children: React.ReactNode; // children can be any valid React node (elements, strings, numbers, fragments, etc.)
}

function Offcanvas({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-end z-50 ">
      {/* The actual modal content container */}
      {/* Removed mx-auto as it's no longer needed with justify-end */}
      <div className="bg-white  shadow-xl w-full max-w-md h-full overflow-y-auto">
        {/* Modal Header: Displays the title and a close button */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
          <button
            onClick={onClose} // Calls the onClose function passed from the parent
            className="text-gray-500 hover:text-gray-700 focus:outline-none"
            aria-label="Close modal" // Good for accessibility
          >
            {/* SVG for the close icon */}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        {/* Modal Body: This is where the dynamic content (children) will be rendered */}
        <div className="p-4">
          {children}{' '}
          {/* This is the placeholder for any content passed into the Modal */}
        </div>
      </div>
    </div>
  );
}

export default Offcanvas;
