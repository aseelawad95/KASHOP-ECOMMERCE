import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstancs";
import { useLanguageStore } from './../Store/useLanguageStore';

export default function UseProducts() {
  const language = useLanguageStore((state) => state.lang);
  const getProducts = async () => {
     const response = await axiosInstance.get(`Products`);
   
     console.log(response.data.response.data)
    return response.data.response.data;
  };
  return useQuery({
    queryKey: ["Products",language],
    queryFn: getProducts,
    staleTime: 1000 * 60 * 1,
  });
}
