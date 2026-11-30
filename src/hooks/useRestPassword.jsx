import { useMutation } from "@tanstack/react-query";
import { toast, Slide } from "react-toastify";
import axiosAuthInstance from './../api/axiosAuthInstance';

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

export default function useRestPassword() {
  return useMutation({
    mutationFn: async ({ code, newPassword, email }) => {
      const payload = { code, newPassword, email };

      const { data } = await axiosAuthInstance.patch(
        "auth/Account/ResetPassword",
        payload
      );

      return data;
    },

    onSuccess: () => {
      toast.success("Password reset successfully", toastOptions);
    },

    onError: (error) => {
      const data = error?.response?.data;

      const firstError = data?.errors
        ? Object.values(data.errors).flat()[0]
        : null;

      toast.error(
        firstError || data?.message || "Something went wrong",
        toastOptions
      );
    },
  });
}