import React, { useState } from 'react';
import { Files, Check } from 'lucide-react';

type CopyButtonProps = {
  textToCopy: string;
  onCopy?: () => void;
};

const CopyButton: React.FC<CopyButtonProps> = ({ textToCopy, onCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      if (onCopy) onCopy();
      setTimeout(() => setCopied(false), 1000);
    } catch {
      alert('Failed to copy');
    }
  };
  return (
    <button
      type="button"
      className={`ml-2 p-1 rounded transition-colors duration-200 ${
        copied ? 'bg-green-600 hover:bg-green-700' : ' hover:bg-blue-700'
      }`}
      onClick={handleCopy}
      title={copied ? 'Copied!' : 'Copy'}
      aria-live="polite"
    >
      {copied ? (
        <Check className="w-4 h-4 text-white" />
      ) : (
        <Files className="w-4 h-4  text-blue-700" />
      )}
    </button>
  );
};

export default CopyButton;
