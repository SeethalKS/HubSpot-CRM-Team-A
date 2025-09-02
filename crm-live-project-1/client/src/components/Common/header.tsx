import React, { useEffect, useState } from 'react';
import { Search, Bell } from 'lucide-react';
import SignOut from '../SignOut/SignOut';
import { loggedUser } from '../../utils/helper/username';
import { toast } from 'react-toastify';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState<string>('');
  const [email, setEmail] = useState<string>('');

  useEffect(() => {
    setUserName(loggedUser() || '');
    setEmail(loggedUser('email') || '');
  }, []);
  const handleSignOut = () => {
    // 1. Remove token
    localStorage.removeItem('token');

    setIsOpen(false);

    toast.success('You have been signed out.');

    setTimeout(() => {
      window.location.href = '/login';
    }, 800);
  };
  return (
    <header className="bg-white px-8 py-3 shadow z-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">CRM</h1>
        <div className="flex items-center space-x-6">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="pl-9 pr-4 py-2 w-64 h-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm bg-[#f9f9fb]"
            />
          </div>
          <button className="w-12 h-12 flex items-center justify-center border border-gray-200 rounded-lg text-gray-400 hover:text-gray-600">
            <Bell className="w-5 h-5" />
          </button>
          <div
            className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className="text-white text-sm font-medium">
              {userName ? userName.charAt(0).toUpperCase() : ''}
            </span>
          </div>
        </div>
      </div>
      <SignOut
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        userName={userName}
        email={email}
        onSignOut={handleSignOut}
      />
    </header>
  );
};

export default Header;
