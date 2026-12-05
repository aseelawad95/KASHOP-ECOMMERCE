import { useQuery } from "@tanstack/react-query";
import axiosAuthInstance from './../api/axiosAuthInstance';
import { useLanguageStore } from './../Store/useLanguageStore';

export default function UseProfile() {
  const language = useLanguageStore((state) => state.lang);
  const getData = async () => {
    const response = await axiosAuthInstance.get(`profile`);
   
     
    
     console.log(response.data);
    return response.data;
  };
  return useQuery({
    queryKey: ["Profile",language],
    queryFn: getData,
    staleTime: 1000 * 60 * 1,
  });
}
