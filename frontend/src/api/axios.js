import axios from 'axios';

// Vite ortam değişkenlerinden API'nin temel URL'sini al
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

// Axios'un bir örneğini (instance) temel URL ile oluştur
const axiosInstance = axios.create({
  baseURL: apiBaseUrl
});

export default axiosInstance;
