import { useQuery } from "@tanstack/react-query";
import axiosInstance from './../api/axiosInstancs';
import { useLanguageStore } from "../Store/useLanguageStore";

export default function UseCategories() {
  const language = useLanguageStore((state) => state.lang);
  const getCategories = async () => {
     const response = await axiosInstance.get(`Categories`);
      console.log("Fetched categories:", response.data.response.data); 
    return response.data.response.data;
  };
  return useQuery({
    queryKey: ["Categories",language],
    queryFn: getCategories,
    staleTime: 1000 * 60 * 1,
  });
}
