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

export default function useDeleteCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await axiosAuthInstance.delete("Carts/clear");
      return data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Cart cleared", toastOptions);
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "Something went wrong",
        toastOptions
      );
    },
  });
}