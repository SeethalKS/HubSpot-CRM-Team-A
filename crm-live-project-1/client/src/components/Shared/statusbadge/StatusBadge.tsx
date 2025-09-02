import React from 'react';

interface Props {
  status: string;
}

const StatusBadge: React.FC<Props> = ({ status }) => {
  const colorMap: Record<string, string> = {
    New: 'bg-blue-100 text-blue-600',
    Open: 'bg-green-200 text-green-600',
    'In Progress': 'bg-yellow-100 text-yellow-600',
    Cancelled: 'bg-red-100 text-red-600',
  };

  const classes = colorMap[status] || 'bg-gray-100 text-gray-600';

  return (
    <span
      className={`
        flex items-center justify-center
         py-1 w-28
        rounded
        text-[9px] sm:text-xs md:text-sm 
        font-semibold 
        whitespace-nowrap 
        ${classes}
      `}
    >
      <span className={`w-1 h-2 py-4 rounded-full ${classes.split(' ')[1]}`} />
      {status}
    </span>
  );
};

export default StatusBadge;
