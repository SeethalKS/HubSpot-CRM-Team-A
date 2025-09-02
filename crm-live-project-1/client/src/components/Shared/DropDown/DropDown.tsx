import React from 'react';
import { twMerge } from 'tailwind-merge';

interface Option {
  value: string;
  label: string;
}

interface DropDownProps {
  id: string;
  label: string; // used as the placeholder
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Option[];
  className?: string;
}

const DropDown: React.FC<DropDownProps> = ({
  id,
  label,
  value,
  onChange,
  options,
  className,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === 'all') {
      // reset filter to empty, so placeholder shows
      onChange({ ...e, target: { ...e.target, value: '' } });
    } else {
      onChange(e);
    }
  };
  return (
    <select
      id={id}
      value={value}
      onChange={handleChange}
      className={twMerge(
        `border border-gray-300 text-gray-500 text-sm rounded-md focus:ring-indigo-500 focus:border-indigo-500 block w-full px-3 py-2`,
        className,
      )}
    >
      {/* Placeholder option */}
      <option value="" disabled hidden>
        {label}
      </option>

      {/* Render options */}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export default DropDown;
