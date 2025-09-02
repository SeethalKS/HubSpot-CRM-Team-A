import React from 'react';
import { twMerge } from 'tailwind-merge';

interface SearchInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  icon: React.ReactNode;
  className?: string;
}

const SearchInputs: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  icon = '🔍',
  className = '',
}) => {
  return (
    <div
      className={twMerge(
        `flex items-center bg-gray-100 px-3 py-2 rounded-lg w-80 text-sm text-gray-600 border border-gray-300`,
        className,
      )}
    >
      <span className="mr-2">{icon}</span>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="bg-transparent outline-none w-full"
      />
    </div>
  );
};

export default SearchInputs;
