import {
  Box,
  CircularProgress,
  Alert,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
} from "@mui/material";
import { useState } from "react";
import useCart from "./../../hooks/useCart";
import useCheckout from "../../hooks/useCheckout";
import CartItem from "./../Cart/CartItem";

export default function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("Cash");

  const { data: cartData, isPending, isError, error } = useCart();
  const { mutate: checkout, isPending: isCheckoutPending } = useCheckout();

  const handleCheckout = () => {
    checkout({ paymentMethod });
  };

  if (isPending) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        {error?.response?.data?.message || "Something went wrong"}
      </Alert>
    );
  }

  return (
    <Box className="py-20 px-4">
      {cartData?.items?.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <FormControl component="fieldset">
        <FormLabel component="legend">Payment Method</FormLabel>
        <RadioGroup
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          name="payment-method"
        >
          <FormControlLabel value="Cash" control={<Radio />} label="Cash on Delivery" />
          <FormControlLabel value="Visa" control={<Radio />} label="Visa" />
        </RadioGroup>
      </FormControl>

      <Button
        variant="contained"
        color="primary"
        fullWidth
        sx={{ mt: 2 }}
        onClick={handleCheckout}
        disabled={isCheckoutPending}
      >
        Place Order
      </Button>
    </Box>
  );
}