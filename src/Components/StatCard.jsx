import { Paper, Typography } from "@mui/material";

export default function StatCard({ value, label, description, color }) {
  return (
    <Paper
      elevation={0}
      className="w-full min-w-0 rounded-2xl border border-line bg-section px-4 py-6 text-center shadow-md sm:px-5 sm:py-8 lg:px-6 lg:py-10"
    >
      <Typography
        component="p"
        className="text-4xl font-bold leading-none sm:text-5xl lg:text-[56px]"
        sx={{ color }}
      >
        {value}
      </Typography>

      <Typography
        component="p"
        className="mt-3 text-base font-semibold text-ink sm:mt-4 sm:text-lg"
      >
        {label}
      </Typography>

      <Typography
        component="p"
        className="mt-2 text-sm leading-5 text-muted"
      >
        {description}
      </Typography>
    </Paper>
  );
}