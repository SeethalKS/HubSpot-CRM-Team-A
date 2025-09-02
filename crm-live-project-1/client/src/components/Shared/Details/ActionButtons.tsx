import type React from 'react';

interface Action {
  icon: React.ElementType;
  label: string;
  value: string;
  disabled?: boolean;
  key?: string | number;
}

interface ActionButtonsProps {
  actions: Action[];
  onClick: (value: string) => void;
  className?: string;
  buttonClassName?: string;
  iconClassName?: string;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  actions,
  onClick,
  className = '',
  iconClassName = '',
}) => {
  return (
    <div
      className={`bg-gray-100 rounded-lg py-2 px-3 flex items-center justify-evenly   ${className}`}
    >
      {actions.map(({ icon: Icon, label, value, disabled, key }, idx) => (
        <div key={key ?? idx} className="flex flex-col items-center">
          <div
            onClick={() => !disabled && onClick(value)}
            className={`border border-gray-300 rounded-lg bg-white p-2 flex items-center justify-center cursor-pointer ${
              disabled ? 'opacity-50 cursor-not-allowed' : ''
            } ${iconClassName}`}
          >
            <Icon className="size-4 text-indigo-600" />
          </div>
          <span className="text-xs mt-1 text-gray-700 font-medium">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default ActionButtons;
