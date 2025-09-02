import React from 'react';
import { MainContent } from './MainContent';
import { ModuleType } from '../../types/types';

interface ActivityContainerProps {
  moduleType: ModuleType;
  moduleId: string;
  searchTerm: string;
}

export const ActivityContainer: React.FC<ActivityContainerProps> = ({
  moduleType,
  moduleId,
  searchTerm,
}) => {
  return (
    <MainContent
      moduleType={moduleType}
      moduleId={moduleId}
      searchTerm={searchTerm}
    />
  );
};
