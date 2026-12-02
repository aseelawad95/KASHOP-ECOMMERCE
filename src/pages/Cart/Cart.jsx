
import useCart from '../../hooks/useCart';
import { Box, Button, CircularProgress, Alert } from '@mui/material';
import { Link } from 'react-router';
// import { useAuthStore } from '../../Store/useAuthStore';
import CartSummary from './CartSummary';
import CartItem from './CartItem';


export default function Cart() {
    const {data: cartData, isPending, isError, error} = useCart();
    console.log(cartData);
   

  if(isPending){
    return <CircularProgress/>
  }
  if(isError){
    return <Alert severity="error">{error?.response?.data?.message || "Something went wrong"}</Alert>
  }
  return (
    <Box className="py-20 px-4">
      {cartData?.items?.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
      <CartSummary total={cartData?.cartTotal || 0} />
      <Button variant="contained" color="primary" fullWidth sx={{ mt: 2 }} component={Link} to="/checkout">
        Proceed to Checkout
      </Button>
    </Box>
  )
}
