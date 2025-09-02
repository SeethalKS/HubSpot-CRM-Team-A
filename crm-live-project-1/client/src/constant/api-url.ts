const BASE_URL: string = import.meta.env.VITE_API_BASE_URL;
console.log('BASE_URL from .env:', BASE_URL);
export const API_URL = `${BASE_URL}/api/v1`;
