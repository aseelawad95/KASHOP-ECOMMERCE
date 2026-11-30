import  axios  from 'axios';
import { useLanguageStore } from '../Store/useLanguageStore';


const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASEURL,
  headers: {
    "Accept-Language": "en",
  },
});

axiosInstance.interceptors.request.use((config) =>{
  config.headers['Accept-Language'] = useLanguageStore.getState().lang;
  return config;
})

export default axiosInstance;