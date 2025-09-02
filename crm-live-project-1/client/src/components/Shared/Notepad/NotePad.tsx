// components/NotePad.tsx
import React, { useState } from 'react';

interface NotePadProps {
  value: string;
  onChange: (val: string) => void;
}

export const NotePad: React.FC<NotePadProps> = ({ value, onChange }) => {
  const [internalValue, setInternalValue] = useState(value);

  const formatText = (formatType: 'bold' | 'italic' | 'underline') => {
    let formatted = internalValue;
    switch (formatType) {
      case 'bold':
        formatted += '**bold** ';
        break;
      case 'italic':
        formatted += '*italic* ';
        break;
      case 'underline':
        formatted += '__underline__ ';
        break;
    }
    setInternalValue(formatted);
    onChange(formatted);
  };

  const insertBullet = () => {
    const formatted = internalValue + '\n• ';
    setInternalValue(formatted);
    onChange(formatted);
  };

  const insertNumber = () => {
    const lines = internalValue.split('\n');
    const count = lines.filter((line) => /^\d+\./.test(line)).length + 1;
    const formatted = internalValue + `\n${count}. `;
    setInternalValue(formatted);
    onChange(formatted);
  };

  return (
    <div className="rounded-md border border-gray-300">
      <div className="flex gap-2 items-center p-2 bg-gray-50 border-b text-gray-700 text-sm">
        <button
          type="button"
          onClick={() => formatText('bold')}
          className="font-bold"
        >
          B
        </button>
        <button
          type="button"
          onClick={() => formatText('italic')}
          className="italic"
        >
          I
        </button>
        <button
          type="button"
          onClick={() => formatText('underline')}
          className="underline"
        >
          U
        </button>
        <button type="button" onClick={insertBullet}>
          • List
        </button>
        <button type="button" onClick={insertNumber}>
          1. List
        </button>
      </div>
      <textarea
        className="w-full p-2 min-h-[120px] focus:outline-none resize-y"
        value={internalValue}
        onChange={(e) => {
          setInternalValue(e.target.value);
          onChange(e.target.value);
        }}
        placeholder="Enter note"
      />
    </div>
  );
};
