import React from 'react';
import { HiChevronLeft } from 'react-icons/hi';

interface HeaderProps {
  title: string;
  onBack?: () => void;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ title, onBack, className = '' }) => (
  <div className={`flex items-center ${className}`}>
    <button
      onClick={onBack}
      className="flex items-center gap-1 hover:underline font-semibold"
    >
      <HiChevronLeft className="w-5 h-5" />
      <span>{title}</span>
    </button>
  </div>
);

export default Header;
