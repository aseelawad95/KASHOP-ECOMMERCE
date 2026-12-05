import { Box, IconButton, Typography } from "@mui/material";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

export default function QuantityControl({
  value,
  onIncrease,
  onDecrease,
  disabled = false,
}) {
  return (
    <Box className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
      <IconButton
        size="small"
        onClick={onDecrease}
        disabled={disabled || value <= 1}
      >
        <RemoveRoundedIcon fontSize="small" />
      </IconButton>

      <Typography className="w-8 text-center text-sm! font-semibold!">
        {value}
      </Typography>

      <IconButton size="small" onClick={onIncrease} disabled={disabled}>
        <AddRoundedIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}