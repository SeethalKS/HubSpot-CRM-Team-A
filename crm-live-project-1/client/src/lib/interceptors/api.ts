import axios, { InternalAxiosRequestConfig } from 'axios';
import { API_URL } from '../../constant/api-url';
import { toast } from 'react-toastify';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const accessToken = localStorage.getItem('token');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response && error.response.status === 401) {
      toast.error('Session expired. Please log in again.');

      localStorage.removeItem('token');
    }

    return Promise.reject(error);
  },
);

export default api;
