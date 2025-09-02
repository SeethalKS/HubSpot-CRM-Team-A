// DateDropDown.tsx

import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaRegCalendar } from 'react-icons/fa';

interface DateDropDownProps {
  id: string;
  value: Date | null;
  onChange: (date: Date | null) => void;
  className?: string;
  placeholder?: string;
}

const DateDropDown: React.FC<DateDropDownProps> = ({
  id,
  value,
  onChange,
  className = '',
  placeholder = '', // 👈 HERE
}) => {
  return (
    <div className="relative w-[145px]">
      <DatePicker
        id={id}
        selected={value}
        onChange={onChange}
        placeholderText={placeholder}
        dateFormat="dd-MM-yyyy"
        className={`w-full border border-gray-300 text-gray-500 text-sm rounded-md focus:outline-none focus:ring-0 focus:ring-indigo-500 focus:border-indigo-500 px-3 py-2  ${className}`}
      />
      <FaRegCalendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-black pointer-events-none text-gray-500" />
    </div>
  );
};

export default DateDropDown;
