import React, { useMemo, useState } from 'react';
import { Activity } from '../../types/types';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { UniformTabContainer } from './UniformTabContainer';
import Button from '../Shared/button/Button';
import {
  groupAndSortByMonth,
  formatDateTimeDisplay,
} from '../../utils/helper/dateUtils.ts';

interface NotesTabProps {
  activities: Activity[];
  onCreateNote: () => void;
}

export const NotesTab: React.FC<NotesTabProps> = ({
  activities,
  onCreateNote,
}) => {
  const [expandedNote, setExpandedNote] = useState<string | null>(null);
  const notes = activities.filter((a) => a.type === 'note');

  const groupedNotes = useMemo(() => {
    // 1. Create a 'date' property from 'createdAt' so the grouping function works
    const notesWithDateProp = notes.map((note) => ({
      ...note,
      date: note.createdAt,
    }));
    return groupAndSortByMonth(notesWithDateProp, 'Uncategorized');
  }, [notes]);

  const toggleNote = (id: string) => {
    setExpandedNote(expandedNote === id ? null : id);
  };

  return (
    <UniformTabContainer
      title="Notes"
      headerAction={
        <Button onClick={onCreateNote} className="py-1">
          Create Note
        </Button>
      }
      scrollHeight="max-h-[445px]"
    >
      {notes.length === 0 ? (
        <p className="text-gray-600 text-sm w-full">
          No notes available for this lead.
        </p>
      ) : (
        Object.entries(groupedNotes).map(([monthYear, notesInMonth]) => (
          <div key={monthYear} className="mb-8 w-full">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              {monthYear}
            </h4>
            <div className="space-y-4 w-full">
              {notesInMonth.map((note) => (
                <div
                  key={note.id}
                  className="border rounded-md bg-white p-4 w-full flex justify-between items-start shadow-sm"
                >
                  <div className="w-full">
                    <div
                      className="cursor-pointer"
                      onClick={() => toggleNote(note.id)}
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex items-center">
                          {expandedNote === note.id ? (
                            <ChevronRight className="w-4 h-4 mr-1 text-[#6436e2]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 mr-1 text-[#6436e2]" />
                          )}
                          <span className="text-sm font-bold text-gray-700">
                            Note
                          </span>
                          <span className="text-sm font-me  text-gray-700 ml-1">
                            by {note.sender}
                          </span>
                        </div>
                        {note.assignee && (
                          <span className="text-sm text-gray-700">
                            by {note.assignee}
                          </span>
                        )}
                      </div>
                      {!expandedNote && note.description && (
                        <div className="text-sm text-gray-500 mt-1 ml-5 line-clamp-1">
                          {note.description.split('\n')[0]}
                        </div>
                      )}
                    </div>

                    <div
                      className={`overflow-hidden transition-all duration-200 ${expandedNote === note.id ? 'max-h-96' : 'max-h-0'}`}
                    >
                      <div className="pt-1 pl-5 space-y-1">
                        {(note.description || 'Sample Note')
                          .split('\n')
                          .map((line, index) => (
                            <p
                              key={index}
                              className="text-sm text-gray-500 break-words"
                            >
                              {line || <br />}
                            </p>
                          ))}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-600 whitespace-nowrap mt-1">
                    {formatDateTimeDisplay(note.createdAt)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </UniformTabContainer>
  );
};
