import axios from "axios";
console.log("Backend:", import.meta.env.VITE_BACKEND);
const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND}/api/v1`,
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
