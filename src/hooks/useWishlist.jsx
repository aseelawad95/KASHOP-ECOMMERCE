
import { useAuthStore } from './../Store/useAuthStore';
import axiosAuthInstance from './../api/axiosAuthInstance';
import { useQuery } from '@tanstack/react-query';
import { useLanguageStore } from './../Store/useLanguageStore';


export default function useWishlist() {
  const language = useLanguageStore((state) => state.lang);
    const token = useAuthStore((state) => state.token);
    const getWishlist = async () =>{
        const response = await axiosAuthInstance.get('Wishlist');
        console.log(response.data);
           return response.data;
    }

  return useQuery({
    queryKey: ['wishlist',language],
    queryFn: getWishlist,
    enabled: !!token,
    staleTime: 1000 * 60 * 5, 
  })
    
}
