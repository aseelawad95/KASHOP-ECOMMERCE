
import { useAuthStore } from './../Store/useAuthStore';
import axiosAuthInstance from './../api/axiosAuthInstance';
import { useQuery } from '@tanstack/react-query';
import { useLanguageStore } from './../Store/useLanguageStore';


export default function useCart() {
  const language = useLanguageStore((state) => state.lang);
    const token = useAuthStore((state) => state.token);
    // console.log(token)
    const getCart = async () =>{
        const response = await axiosAuthInstance.get('Carts');
        console.log(response.data);
           return response.data;
    }

  return useQuery({
    queryKey: ['cart',language],
    queryFn: getCart,
    enabled: !!token,
    staleTime: 1000 * 60 * 5, 
  })
    
}
