import { Box, Chip } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import { requirements } from "../../pages/ResetPassword/constants";

export default function RequirementChips({ met }) {
  return (
    <Box className="mb-6 flex flex-wrap gap-1.5">
      {requirements.map((r, i) => (
        <Chip
          key={r.key}
          size="small"
          icon={<CheckIcon className="text-xs!" />}
          label={r.label}
          className="text-[10px] font-semibold"
          sx={{
            backgroundColor: met[i] ? "#c9f2ea" : "#eef0fb",
            color: met[i] ? "#0b5748" : "#64748b",
            "& .MuiChip-icon": { color: met[i] ? "#0f6b5a" : "#94a3b8" },
          }}
        />
      ))}
    </Box>
  );
}