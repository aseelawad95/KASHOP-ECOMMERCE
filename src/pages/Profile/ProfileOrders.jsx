import { Container, Typography,Box ,Alert,Paper,Stack} from "@mui/material";
import UseProfile from "./../../hooks/useProfile";
import PageBreadcrumbs from "./../../Components/PageBreadcrumbs";
import OrdersToolbar from "./Orders/OrdersToolbar";
import useOrdersFilter from './Orders/useOrdersFilter';
import OrdersSkeleton from './Orders/OrdersSkeleton';
import OrderCard from './Orders/OrderCard';

export default function ProfileOrders() {
  const { data, isPending, isError } = UseProfile();
  const orders = data?.orders ?? [];
   const { filteredOrders, ...toolbarProps } = useOrdersFilter(orders);
    const hasOrders = !isPending && !isError && filteredOrders.length > 0;
  const isEmpty = !isPending && !isError && filteredOrders.length === 0;
  console.log(orders);

  return (
    <Container
      component="section"
      maxWidth={false}
      className="max-w-5xl px-4 py-6 sm:px-6"
    >
      <PageBreadcrumbs current="My Orders" />
      <Typography
        className="mt-4 text-3xl font-bold text-ink sm:text-4xl"
        variant="h4"
        component="h1"
      >
        My Orders
      </Typography>
      <Typography className="mt-2 text-muted">
        View, track, and manage your past and current orders.
      </Typography>
            <OrdersToolbar totalCount={orders.length} {...toolbarProps} />
      <Box  className="mt-6">
            {isPending && <OrdersSkeleton />}

            {isError && (
          <Alert severity="error">
            Something went wrong while loading your orders. Please try again.
          </Alert>
        )}


        {isEmpty && (
          <Paper
            variant="outlined"
            elevation={0}
            className="rounded-2xl border-dashed border-line bg-transparent py-16 text-center"
          >
            <Typography className="text-muted">
              No orders found for the selected filters.
            </Typography>
          </Paper>
        )}
     


     {hasOrders && (
          <Stack spacing={2.5}>
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                // onView={handleView}
                // onCancel={handleCancel}
              />
            ))}
          </Stack>
        )}

      </Box>
    </Container>
  );
}
