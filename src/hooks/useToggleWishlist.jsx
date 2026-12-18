import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast, Slide } from "react-toastify";
import axiosAuthInstance from "../api/axiosAuthInstance";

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

export default function useToggleWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId) => {
      const { data } = await axiosAuthInstance.post(
        `Wishlist/toggle/${productId}`
      );
      return data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },

    onError: (error) => {
      console.error("toggleWishlist error:", error?.response ?? error);
      toast.error(
        error?.response?.data?.message || "Something went wrong",
        toastOptions
      );
    },
  });
}