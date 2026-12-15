import { Box, Paper, Typography, IconButton, Stack } from "@mui/material";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import useUpdateCartItem from "../../hooks/useUpdateCartItem";
import useDeleteItem from "./../../hooks/useDeleteItem";
import { formatMoney } from "./../Profile/Orders/Utils";
import QuantityStepper from "./QuantityStepper";

export default function CartItem({ item }) {
  const { mutate: updateCartItem } = useUpdateCartItem();
  const { mutate: deleteCartItem } = useDeleteItem();

  const handelIncrease = () => {
    updateCartItem({ productId: item.productId, count: item.count + 1 });
  };
  const handelDecrease = () => {
    if (item.count > 1) {
      updateCartItem({ productId: item.productId, count: item.count - 1 });
    }
  };
  const handelDelete = () => {
    deleteCartItem({ productId: item.productId });
  };

  return (
    <Paper
      component="article"
      variant="outlined"
      elevation={0}
      className="rounded-xl border-line bg-white p-4 shadow-sm dark:bg-section mt-2"
    >
      <Stack direction="row" spacing={2}>
        <Box
          component="img"
          src={item.productImage}
          alt={item.productName}
          className="size-17.5 shrink-0 rounded-lg bg-field object-cover"
        />

        <Stack className="min-w-0 flex-1">
          <Stack direction="row" alignItems="flex-start" spacing={3}>
            <Stack className="min-w-0 flex-1">
              <Typography
                variant="subtitle1"
                component="h3"
                className="truncate text-base font-bold text-ink pl-2"
              >
                {item.productName}
              </Typography>
            </Stack>
            <IconButton
              size="small"
              aria-label={`Remove ${item.productName}`}
              onClick={handelDelete}
              className="text-muted hover:text-red-700 "
            >
              <DeleteOutlineRoundedIcon fontSize="small" />
            </IconButton>
          </Stack>

          <Stack
            direction="row"
            alignItems="center"
            className="flex-wrap justify-between gap-x-4 gap-y-2"
          >
            <Typography className="text-sm text-muted pl-2">
              {formatMoney(item.price)} each
            </Typography>
            <Stack direction="row" alignItems="center" className="gap-6">
              <QuantityStepper
                quantity={item.count}
                onIncrease={handelIncrease}
                onDecrease={handelDecrease}
              />
              <Typography
                component="span"
                className="min-w-20 text-right text-base font-bold text-ink"
              >
                {formatMoney(item.price * item.count)}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Paper>
  );
}