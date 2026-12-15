import { Stack, Typography } from "@mui/material";

export default function FilterSection({ title, action, children }) {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography component="h3" className="text-sm font-semibold text-ink">
          {title}
        </Typography>
        {action}
      </Stack>
      {children}
    </Stack>
  );
}