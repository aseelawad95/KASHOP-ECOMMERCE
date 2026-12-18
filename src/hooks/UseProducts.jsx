import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useLanguageStore } from "./../Store/useLanguageStore";
import axiosAuthInstance from './../api/axiosAuthInstance';

export default function UseProducts({
  page = 1,
  limit = 10,
  sortBy,
  ascending,
  search,
} = {}) {
  const language = useLanguageStore((state) => state.lang);
  const cleanSearch = search?.trim() || undefined;

  const getProducts = async () => {
    const response = await axiosAuthInstance.get("Products", {
      params: {
        page,
        limit,
        sortBy,
        ascending,
        search: cleanSearch,
      },
    });

    const result = response.data.response;
    const items = result.data ?? [];

      console.log("result :",result);
      
    const totalCount =
      result.totalCount ?? result.totalItems ?? result.total ?? items.length;
    const totalPages =
      result.totalPages ?? Math.max(1, Math.ceil(totalCount / limit));

    return { items, totalCount, totalPages };
  };

  return useQuery({
    queryKey: ["Products", language, page, limit, sortBy, ascending, cleanSearch],
    queryFn: getProducts,
    staleTime: 1000 * 60,
    placeholderData: keepPreviousData,
  });
}