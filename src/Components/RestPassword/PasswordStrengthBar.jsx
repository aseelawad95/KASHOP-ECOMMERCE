import { Box, Typography } from "@mui/material";

export default function PasswordStrengthBar({ strength, score }) {
  return (
    <Box className="mb-4">
      <Box className="mb-1 flex items-center justify-between">
        <Typography className="text-[11px] font-semibold text-slate-600">
          Password Strength
        </Typography>
        {strength && (
          <Typography
            className="text-[11px] font-bold"
            sx={{ color: strength.color }}
          >
            {strength.label}
          </Typography>
        )}
      </Box>
      <Box className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            className="h-1.5 flex-1 rounded-full transition-colors"
            sx={{
              backgroundColor:
                strength && i < score ? strength.color : "#dfe3f3",
            }}
          />
        ))}
      </Box>
    </Box>
  );
}