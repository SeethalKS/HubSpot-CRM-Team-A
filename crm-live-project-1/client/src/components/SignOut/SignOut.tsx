import React, { useEffect, useRef } from 'react';
import { LogOut, Mail, X } from 'lucide-react'; // Import the close icon
import Button from '../Shared/button/Button';

interface SignOutProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  email: string;
  onSignOut: () => void;
}

const SignOut: React.FC<SignOutProps> = ({
  isOpen,
  onClose,
  userName,
  email,
  onSignOut,
}) => {
  const popupRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={popupRef}
      className="absolute right-8 mt-2 w-72 bg-white rounded-xl shadow-lg border border-gray-200 z-50"
    >
      {/* Close Icon */}
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 transition"
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>

      {/* User Info */}
      <div className="p-4 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
          {userName ? userName.charAt(0).toUpperCase() : 'U'}
        </div>
        <h3 className="mt-3 text-lg font-medium text-gray-900">
          Hi, {userName || 'User'}
        </h3>
        <div className="flex items-center text-gray-500 mt-1 text-sm">
          <Mail className="w-4 h-4 mr-2" />
          {email || 'email@example.com'}
        </div>
      </div>

      {/* Reusable Button */}
      <div className="border-t p-3">
        <Button
          onClick={onSignOut}
          variant="indigobg"
          size="md"
          className="w-full gap-2"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );
};

export default SignOut;
