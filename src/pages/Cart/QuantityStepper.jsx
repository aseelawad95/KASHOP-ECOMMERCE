import { IconButton, Stack, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";

export default function QuantityStepper({
  quantity,
  onIncrease,
  onDecrease,
  disabled = false,
}) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      className="rounded-lg bg-field px-1 py-0.5"
    >
      <IconButton
        size="small"
        aria-label="Decrease quantity"
        onClick={onDecrease}
        disabled={disabled || quantity <= 1}
        className="text-ink"
      >
        <RemoveRoundedIcon fontSize="small" />
      </IconButton>

      <Typography
        component="span"
        className="w-8 text-center text-sm font-semibold text-ink"
      >
        {quantity}
      </Typography>

      <IconButton
        size="small"
        aria-label="Increase quantity"
        onClick={onIncrease}
        disabled={disabled}
        className="text-ink"
      >
        <AddRoundedIcon fontSize="small" />
      </IconButton>
    </Stack>
  );
}