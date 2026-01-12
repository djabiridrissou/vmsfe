// src/services/axiosConfig.ts
import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoadUserRequest = error.config?.url?.includes('/auth/load-user');
    if (error.response?.status === 401 && 
        window.location.pathname !== "/login" && 
        !isLoadUserRequest) {
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;