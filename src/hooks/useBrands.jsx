import { useQuery } from "@tanstack/react-query";
import axiosInstance from './../api/axiosInstancs';
import { useLanguageStore } from "../Store/useLanguageStore";

export default function useBrands() {
  const language = useLanguageStore((state) => state.lang);
  const getBrands = async () => {
     const response = await axiosInstance.get(`Brands`);
      console.log("Fetched Brands:", response.data.response); 
    return response.data.response;
  };
  return useQuery({
    queryKey: ["Brands",language],
    queryFn: getBrands,
    staleTime: 1000 * 60 * 1,
  });
}
