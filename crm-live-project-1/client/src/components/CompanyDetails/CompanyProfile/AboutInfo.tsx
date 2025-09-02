import { useState } from 'react';
import { FaRegPenToSquare } from 'react-icons/fa6';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';

interface Props<T extends object> {
  title?: string;
  data: T;
  fields: { label: string; value: keyof T }[];
  onEditClick?: () => void;
  isInitiallyOpen?: boolean;
}

const AboutInfo = <T extends object>({
  title,
  data,
  fields,
  onEditClick,
  isInitiallyOpen = true,
}: Props<T>) => {
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);

  const toggleOpen = () => setIsOpen((prev) => !prev);

  return (
    <div className="bg-white p-4 border-t-2 border-gray-100">
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={toggleOpen}
      >
        <h2 className="flex items-center text-sm font-medium text-gray-800">
          {isOpen ? (
            <IoIosArrowUp className="mr-1 text-indigo-600" />
          ) : (
            <IoIosArrowDown className="mr-1 text-indigo-600" />
          )}
          {title}
        </h2>
        {onEditClick && (
          <FaRegPenToSquare
            className="mr-4 size-4 text-indigo-600 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              onEditClick();
            }}
          />
        )}
      </div>

      {isOpen && (
        <div className="mt-4 space-y-2 text-sm ">
          {fields.map(({ label, value }, index) => (
            <div key={index}>
              <h4 className="text-gray-500 font-medium">{label}</h4>
              <p className="text-gray-800 pb-2">
                {data[value] != null && data[value] !== ''
                  ? String(data[value])
                  : 'N/A'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AboutInfo;
