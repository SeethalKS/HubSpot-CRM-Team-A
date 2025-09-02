import api from '../../lib/interceptors/api';
import { Activity, ModuleType } from '../../types/types';

export const createActivity = async (activity: Activity): Promise<Activity> => {
  try {
    const response = await api.post('/activities', activity);
    console.log('test', response.data);
    return response.data;
  } catch (error) {
    console.error('activities creation error:', error);
    throw error;
  }
};

export const fetchActivities = async (
  moduleType: ModuleType,
  moduleId: string,
) => {
  try {
    const response = await api.get('/activities', {
      params: { moduleType, moduleId },
    });
    console.log('this be match', response.data);
    return response.data;
  } catch (error) {
    console.error('activities fetching error:', error);
    throw error;
  }
};
