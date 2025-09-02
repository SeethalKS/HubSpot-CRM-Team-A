import React from 'react';
import { NotePad } from '../Shared/Notepad/NotePad'; // Your custom NotePad component
import Button from '../Shared/button/Button';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const CreateNotePanel: React.FC<Props> = ({
  value,
  onChange,
  onClose,
  onSubmit,
}) => (
  <>
    <div
      className="fixed inset-0 bg-black bg-opacity-30 z-40"
      onClick={onClose}
    />
    <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-lg z-50 flex flex-col">
      <div className="flex items-center justify-between p-6 border-b">
        <h2 className="text-lg font-semibold">Create Note</h2>
        <button
          className="text-gray-500 hover:text-gray-700 text-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full p-1"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
      </div>

      <form className="flex-1 flex flex-col p-6" onSubmit={onSubmit}>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Note <span className="text-red-500">*</span>
        </label>

        {/* Using NotePad component instead of textarea */}
        <div className="flex-1 mb-4">
          <NotePad value={value} onChange={onChange} />
        </div>

        <div className="mt-auto flex justify-end gap-2">
          <Button className="flex-1" type="submit">
            Save
          </Button>

          <Button variant="whitebg" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  </>
);
