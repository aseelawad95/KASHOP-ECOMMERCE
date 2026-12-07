import { useMemo } from 'react';
import useCart from '../../hooks/useCart';
import UseProducts from '../../hooks/UseProducts';
import { Box, Button, Alert, Container,Typography,Paper, Stack } from '@mui/material';
import { Link } from 'react-router';
import CartSummary from './CartSummary';
import CartItem from './CartItem';
import CartPageHeader from './CartPageHeader';
import CartSkeleton from './CartSkeleton';
import CartListHeader from './CartListHeader';


export default function Cart() {
    const { data: cartData, isPending, isError, error } = useCart();
  const { data: products } = UseProducts();

  const items = cartData?.items ?? [];
  const subtotal = cartData?.cartTotal || 0;

  const imageById = useMemo(() => {
    const list = Array.isArray(products) ? products : products?.data ?? [];
    return Object.fromEntries(
      list.map((p) => [p.id, p.mainImg ?? p.image ?? p.imageUrl])
    );
  }, [products]);

  
  const handleClear = () => console.log("clear cart");
   

  
  return (
    <Container maxWidth={false} className='max-w-6xlpx-4 py-10 sm:px-6'>
      <CartPageHeader itemsCount={cartData?.items?.length || 0} />
      {isPending && <CartSkeleton />}
      {isError && (
        <Alert severity="error" className="mt-6">
          {error?.response?.data?.message || "Something went wrong"}
        </Alert>
      )}

      {!isPending && !isError && items.length === 0 && (
         <Paper
          variant="outlined"
          elevation={0}
          className="mt-6 rounded-2xl border-dashed border-line bg-transparent py-16 text-center"
        >
          <Typography className="mb-4 text-muted">Your bag is empty.</Typography>
          <Button
            component={Link}
            to={'/'}
            variant="contained"
            disableElevation
            className="rounded-xl bg-brand font-bold normal-case text-white hover:bg-brand/90 px-4"
          >
            Continue Shopping
          </Button>
        </Paper>
      )}


      {!isPending && !isError && items.length > 0 && (
        <Box className='mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] '>
          <Stack spacing={2}>
               <CartListHeader count={items.length} onClear={handleClear}/>
               {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  imageSrc={imageById[item.productId]}
                />
               ))}
          </Stack>
           <CartSummary total={subtotal} />
        </Box>
      )}
    </Container>
  )
}