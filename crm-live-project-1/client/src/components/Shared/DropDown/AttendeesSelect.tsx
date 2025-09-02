// src/components/Shared/DropDown/AttendeesSelect.tsx

import React from 'react';
import Select, { StylesConfig } from 'react-select'; // Import StylesConfig for type safety

type AttendeeOption = {
  value: number;
  label: string;
};

type Props = {
  users: { id: number; name: string }[];
  value: number[];
  onChange: (ids: number[]) => void;
  error?: string; // 1. Add the error prop
};

const AttendeesSelect: React.FC<Props> = ({
  users,
  value,
  onChange,
  error, // Receive the error prop
}) => {
  console.log('Attendees error prop:', error);
  const options: AttendeeOption[] = users.map((u) => ({
    value: u.id,
    label: u.name,
  }));

  const selectedOptions = options.filter((opt) => value.includes(opt.value));

  // 2. Define custom styles that react to the `error` prop
  const customStyles: StylesConfig<AttendeeOption, true> = {
    control: (baseStyles, state) => ({
      ...baseStyles,
      // Conditionally set the border color
      borderColor: error
        ? '#ef4444' // Tailwind's red-500
        : state.isFocused
          ? '#3b82f6' // Tailwind's blue-500
          : '#d1d5db', // Tailwind's gray-300
      // Mimic the focus ring effect from your other inputs
      boxShadow: state.isFocused && !error ? '0 0 0 1px #3b82f6' : 'none',
      '&:hover': {
        borderColor: error ? '#ef4444' : '#9ca3af', // Keep red on hover if error
      },
      borderRadius: '0.375rem', // Ensure it matches other inputs
    }),
  };

  return (
    <Select
      isMulti
      options={options}
      value={selectedOptions}
      onChange={(selected) => {
        const selectedIds = selected.map((opt) => opt.value);
        onChange(selectedIds);
      }}
      styles={customStyles} // 3. Apply the styles here
      classNamePrefix="select"
      placeholder="Choose"
    />
  );
};

export default AttendeesSelect;
