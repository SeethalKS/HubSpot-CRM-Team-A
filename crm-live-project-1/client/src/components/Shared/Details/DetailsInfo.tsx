import React, { useEffect, useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';
import { Clipboard } from 'lucide-react';

interface DropdownOption {
  value: string;
  label: string;
}

interface DetailsInfoProps {
  title: string;
  subtitle?: string;
  subText?: string; // email, website etc.
  amount?: string | number;
  showAmount?: boolean;
  showIcon?: boolean; // New prop to control icon visibility
  dropdownLabel?: string;
  dropdownOptions?: DropdownOption[];
  defaultDropdownValue?: string;
  onDropdownChange?: (value: string) => void;
}

const DetailsInfo: React.FC<DetailsInfoProps> = ({
  title,
  subtitle,
  subText,
  amount,
  showAmount = false,
  showIcon = true, // Default to true for backward compatibility
  dropdownLabel = 'Stage',
  dropdownOptions = [],
  defaultDropdownValue,
  onDropdownChange,
}) => {
  const [selected, setSelected] = useState(defaultDropdownValue || '');

  useEffect(() => {
    if (onDropdownChange) onDropdownChange(selected);
  }, [selected, onDropdownChange]);

  const handleCopy = () => {
    if (subText) navigator.clipboard.writeText(subText);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
      {/* Icon/Avatar - Conditionally rendered */}
      {showIcon && (
        <div className="bg-gray-200 rounded-lg min-w-[5rem] w-20 h-20 p-2 flex items-center justify-center">
          {/* Add image or icon here if needed */}
        </div>
      )}

      <div className="flex flex-col gap-1 w-full max-w-full overflow-hidden">
        <h2 className="text-base font-semibold text-gray-900 truncate">
          {title}
        </h2>

        {subtitle && (
          <p className="text-sm text-gray-500 truncate">{subtitle}</p>
        )}

        {subText && (
          <div className="flex items-center gap-1 text-sm text-indigo-600 font-medium cursor-pointer truncate">
            <span className="truncate">{subText}</span>
            <Clipboard
              size={14}
              className="shrink-0 cursor-pointer"
              onClick={handleCopy}
            />
          </div>
        )}

        {/* Amount (only for Deals) */}
        {showAmount && amount && (
          <p className="text-sm text-gray-700 font-medium">
            Amount:{' '}
            <span className="text-gray-900 font-semibold">{amount}</span>
          </p>
        )}

        {/* Dropdown (e.g. Stage/Status) */}
        {dropdownOptions.length > 0 && (
          <div className="flex items-center text-sm text-gray-700 gap-1">
            <span className="font-medium">{dropdownLabel}:</span>
            <div className="relative">
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="appearance-none bg-transparent font-medium text-gray-900 pr-6 focus:outline-none"
              >
                {dropdownOptions.map((opt, idx) => (
                  <option key={idx} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <HiChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 text-indigo-500 pointer-events-none w-4 h-4" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailsInfo;
