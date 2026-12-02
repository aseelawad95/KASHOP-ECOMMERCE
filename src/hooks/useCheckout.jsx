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

export default function useCheckout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ paymentMethod }) => {
      const { data } = await axiosAuthInstance.post("Checkouts", {
        PaymentMethod: paymentMethod,
      });
      console.log("checkout response:", data);
      return data;
    },

    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });

      if (variables.paymentMethod === "Visa" && data?.url) {
        window.location.href = data.url;
        return;
      }

      toast.success("Checkout successful", toastOptions);
    },

    onError: (error) => {
      console.error("checkout error:", error?.response ?? error);
      toast.error(
        error?.response?.data?.message || "Something went wrong",
        toastOptions
      );
    },
  });
}