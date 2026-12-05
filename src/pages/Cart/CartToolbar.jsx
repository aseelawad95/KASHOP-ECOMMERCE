import { Box, Button, Typography } from "@mui/material";
import RemoveShoppingCartOutlinedIcon from "@mui/icons-material/RemoveShoppingCartOutlined";

export default function CartToolbar({ itemsCount, totalUnits, onClear }) {
  return (
    <Box className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 shadow-sm">
      <Typography className="text-xs! text-slate-600 sm:text-sm!">
        <span className="font-semibold text-slate-900">
          {itemsCount} distinct items selected ({totalUnits} total units)
        </span>
        <span className="hidden sm:inline"> • Instant Reserve Active</span>
      </Typography>

      <Button
        size="small"
        color="error"
        onClick={onClear}
        startIcon={<RemoveShoppingCartOutlinedIcon className="text-[16px]!" />}
        className="shrink-0 text-xs! font-semibold! normal-case!"
      >
        Clear cart
      </Button>
    </Box>
  );
}