import { Box, Chip, Typography } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";

export default function VerifiedBanner() {
  return (
    <Box className="mb-5 flex items-center gap-3 rounded-xl bg-[#c9f2ea] p-3 sm:mb-6">
      <Box className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0f6b5a] text-white">
        <VerifiedIcon fontSize="small" />
      </Box>
      <Box className="min-w-0 grow">
        <Typography className="text-sm font-bold leading-tight text-[#0b5748]">
          Code verified successfully
        </Typography>
        <Typography className="text-xs leading-tight text-[#0f6b5a]">
          Session secured with single-use auth
        </Typography>
      </Box>
      <Chip
        size="small"
        label="TOKEN VALID"
        className="hidden shrink-0 bg-white text-[10px] font-bold text-[#0b5748] sm:flex"
      />
    </Box>
  );
}