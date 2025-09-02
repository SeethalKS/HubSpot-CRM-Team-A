import React from 'react';
import { Eye, Pencil } from 'lucide-react';

export interface Column<T> {
  label: string;
  accessor: keyof T;
  getClassName?: (value: T[keyof T], row: T) => string;
  getCellContent?: (value: T[keyof T], row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  title?: string;
  onEdit?: (row: T) => void;
  onDetails?: (row: T) => void;
  showCheckbox?: boolean;
}

function Table<T extends { id?: string | number }>({
  columns,
  data,
  onEdit,
  onDetails,
  showCheckbox = true,
}: DataTableProps<T>) {
  return (
    <div className="p-4 pt-0 bg-white shadow-md rounded-lg overflow-x-auto">
      <div className="min-w-[600px] w-full text-xs sm:text-sm md:text-base text-left border-2 border-gray-200 rounded-lg">
        {/* Header */}
        <div className="flex bg-[#6436e2] text-white font-medium uppercase rounded-t-lg">
          {showCheckbox && (
            <div className="px-3 py-2 sm:py-3 md:py-4 w-[40px]"></div>
          )}
          {columns.map((col) => (
            <div
              key={String(col.accessor)}
              className="px-3 py-2 sm:py-3 md:py-4 flex-1"
            >
              {col.label}
            </div>
          ))}
          {(onEdit || onDetails) && (
            <div className="px-3 py-2 sm:py-3 md:py-4 w-[100px]">actions</div>
          )}
        </div>

        {/* Body */}
        <div>
          {data.map((row, idx) => (
            <div
              key={(row.id ?? idx) as React.Key}
              className="flex border-b hover:bg-gray-50 transition duration-150"
            >
              {showCheckbox && (
                <div className="px-3 py-2 sm:py-3 md:py-4 w-[40px]"></div>
              )}

              {columns.map((col) => {
                const value = row[col.accessor];
                const content = col.getCellContent
                  ? col.getCellContent(value, row)
                  : String(value);
                const className = col.getClassName
                  ? col.getClassName(value, row)
                  : 'text-gray-600';

                return (
                  <div
                    key={String(col.accessor)}
                    className={`px-3 py-2 sm:py-3 md:py-4 flex-1 font-medium ${!col.getCellContent ? className : ''}`}
                  >
                    {content}
                  </div>
                );
              })}

              {(onEdit || onDetails) && (
                <div className="px-3 py-2 sm:py-3 md:py-4 flex space-x-2 w-[100px]">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(row)}
                      className="text-blue-500 hover:text-blue-700"
                    >
                      <Pencil size={16} />
                    </button>
                  )}
                  {onDetails && (
                    <button
                      onClick={() => onDetails(row)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Eye size={16} />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Table;
