// contexts/ActivitiesContext.tsx
import React, { createContext, useContext, useState } from 'react';
import { Activity, ModuleType } from '../types/types';
import { fetchActivities } from '../utils/api/activities';

interface ActivitiesContextType {
  activities: Activity[];
  setActivities: React.Dispatch<React.SetStateAction<Activity[]>>;
  addActivity: (activity: Activity | Activity[]) => void;
  updateActivities: (
    moduleType: ModuleType,
    moduleId: string,
  ) => Promise<Activity[]>;
}

const ActivitiesContext = createContext<ActivitiesContextType | undefined>(
  undefined,
);

export const ActivitiesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activities, setActivities] = useState<Activity[]>([]);

  const addActivity = (activity: Activity | Activity[]) => {
    if (Array.isArray(activity)) {
      setActivities((prev) => [...activity, ...prev]);
    } else {
      setActivities((prev) => [activity, ...prev]);
    }
  };

  const updateActivities = async (
    moduleType: string,
    moduleId: string,
  ): Promise<Activity[]> => {
    try {
      const data = await fetchActivities(moduleType, moduleId);
      if (Array.isArray(data)) {
        setActivities(data);
        return data;
      }
      return [];
    } catch (error) {
      console.error('Failed to update activities:', error);
      return [];
    }
  };

  return (
    <ActivitiesContext.Provider
      value={{ activities, setActivities, addActivity, updateActivities }}
    >
      {children}
    </ActivitiesContext.Provider>
  );
};

export const useActivitiesContext = () => {
  const context = useContext(ActivitiesContext);
  if (!context) {
    throw new Error(
      'useActivitiesContext must be used within an ActivitiesProvider',
    );
  }
  return context;
};
