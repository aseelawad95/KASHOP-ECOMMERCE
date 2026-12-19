import axiosAuthInstance from "./../api/axiosAuthInstance";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast, Slide } from "react-toastify";

const toastOptions = {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  theme: "light",
  transition: Slide,
};

export default function useDeleteWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await axiosAuthInstance.delete("Wishlist/clear");
      return data;
    },

    onSuccess: () => {
      queryClient.setQueriesData({ queryKey: ["wishlist"] }, (old) =>
        old ? { ...old, response: { ...old.response, items: [] } } : old
      );
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });

      toast.success("Cart Wishlist", toastOptions);
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "Something went wrong",
        toastOptions
      );
    },
  });
}