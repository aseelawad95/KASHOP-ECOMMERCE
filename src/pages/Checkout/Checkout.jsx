import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControl,
  FormControlLabel,
  Paper,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useState } from "react";
import useCart from "./../../hooks/useCart";
import useCheckout from "../../hooks/useCheckout";
import CartItem from "./../Cart/CartItem";

const PAYMENT_OPTIONS = [
  {
    value: "Cash",
    label: "Cash on Delivery",
    description: "Pay in cash when your order arrives",
    icon: <PaymentsOutlinedIcon />,
  },
  {
    value: "Visa",
    label: "Visa",
    description: "Pay securely with your card",
    icon: <CreditCardOutlinedIcon />,
  },
];

function PaymentOption({ option, selected }) {
  return (
    <FormControlLabel
      value={option.value}
      className={`m-0 w-full rounded-xl border px-4 py-3 transition-colors hover:border-brand ${
        selected ? "border-brand bg-gray-50" : "border-gray-200 bg-white"
      }`}
      control={<Radio className="[&.Mui-checked]:text-brand" />}
      label={
        <Box className="flex items-center gap-3">
          <Box className={selected ? "text-brand" : "text-gray-500"}>
            {option.icon}
          </Box>
          <Box>
            <Typography className="font-semibold">{option.label}</Typography>
            <Typography variant="body2" className="text-gray-500">
              {option.description}
            </Typography>
          </Box>
        </Box>
      }
    />
  );
}

function PaymentMethodSection({ value, onChange }) {
  return (
    <Box>
      <Typography variant="h6" className="mb-3 font-bold">
        Payment Method
      </Typography>

      <FormControl component="fieldset" fullWidth>
        <RadioGroup
          value={value}
          onChange={(e) => onChange(e.target.value)}
          name="payment-method"
          className="gap-3"
        >
          {PAYMENT_OPTIONS.map((option) => (
            <PaymentOption
              key={option.value}
              option={option}
              selected={value === option.value}
            />
          ))}
        </RadioGroup>
      </FormControl>
    </Box>
  );
}

function PlaceOrderButton({ loading, onClick }) {
  return (
    <Box>
      <Button
        variant="contained"
        size="large"
        fullWidth
        onClick={onClick}
        disabled={loading}
        className="rounded-xl bg-brand py-3 font-bold normal-case text-white shadow-none hover:bg-brand hover:brightness-90 disabled:bg-brand disabled:text-white disabled:opacity-60"
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : "Place Order"}
      </Button>

      <Box className="mt-3 flex items-center justify-center gap-1 text-gray-500">
        <LockOutlinedIcon fontSize="small" />
        <Typography variant="body2">Secure checkout</Typography>
      </Box>
    </Box>
  );
}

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

      <Paper
        variant="outlined"
        className="mt-6 flex flex-col gap-6 rounded-2xl p-4 sm:p-6"
      >
        <PaymentMethodSection
          value={paymentMethod}
          onChange={setPaymentMethod}
        />

        <PlaceOrderButton
          loading={isCheckoutPending}
          onClick={handleCheckout}
        />
      </Paper>
    </Box>
  );
}