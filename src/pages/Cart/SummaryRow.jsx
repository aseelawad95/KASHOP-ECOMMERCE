import { Box } from "@mui/material";

export default function SummaryRow({ label, value, bold = false }) {
  return (
    <Box className="flex items-center justify-between text-sm text-slate-600">
      <span>{label}</span>
      <span className={bold ? "font-semibold text-slate-900" : ""}>{value}</span>
    </Box>
  );
}