import { useState } from 'react';
import { FaRegPenToSquare } from 'react-icons/fa6';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import Offcanvas from '../Offcanvas/Offcanvas';

interface CollapsibleInfoCardProps<T> {
  title: string;
  isInitiallyOpen?: boolean;
  onToggle?: (isOpen: boolean) => void;
  data: T; // generic so it works with Deal, Ticket, etc.
  className?: string;
  onUpdate?: (updated: T) => void;
  fields: { label: string; value: string | number | null | undefined }[];

  /** 👇 NEW: Accept a form component */
  EditFormComponent: React.ComponentType<{
    initialData: T;
    onCancel: () => void;
    onSave: (updated: T) => void;
  }>;
}

const AboutInfo = <T,>({
  title,
  data,
  isInitiallyOpen = false,
  onToggle,
  onUpdate,
  fields,
  EditFormComponent, // passed dynamically
}: CollapsibleInfoCardProps<T>) => {
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);
  const [isEditing, setIsEditing] = useState(false);

  const toggle = () => {
    const next = !isOpen;
    setIsOpen(next);
    onToggle?.(next);
  };

  const closeDrawer = () => setIsEditing(false);

  return (
    <div className="bg-white rounded-lg p-4">
      {/* Header */}
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={toggle}
      >
        <h2 className="flex items-center text-sm font-medium text-gray-800">
          {isOpen ? (
            <IoIosArrowUp className="mr-1 text-indigo-600" />
          ) : (
            <IoIosArrowDown className="mr-1 text-indigo-600" />
          )}
          {title}
        </h2>
        <FaRegPenToSquare
          className="mr-4 size-4 text-indigo-600 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation(); // prevent toggle when clicking edit
            setIsEditing(true);
          }}
        />
        <Offcanvas title="Edit" isOpen={isEditing} onClose={closeDrawer}>
          <EditFormComponent
            initialData={data}
            onCancel={closeDrawer}
            onSave={(updated) => {
              onUpdate?.(updated);
              setIsEditing(false);
            }}
          />
        </Offcanvas>
      </div>

      {/* Content */}
      {isOpen && (
        <div className="mt-4 space-y-2 text-sm">
          {fields.map((field, index) => (
            <div key={index}>
              <h4 className="text-gray-500 font-medium">{field.label}</h4>
              <p className="text-gray-800 pb-2">{field.value ?? '—'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AboutInfo;
