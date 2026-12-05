import {
  Chip,
  Paper,
  Stack,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { fieldSx } from "./../../ResetPassword/constants";
import { DATE_RANGES } from "./Constant";

const chipClass = (isActive) =>
  `font-medium border transition-colors h-auto [&_.MuiChip-label]:px-4 [&_.MuiChip-label]:py-2 ${
    isActive
      ? "border-brand bg-brand/10 text-brand"
      : "border-transparent bg-section text-ink hover:bg-glow/60"
  }`;

export default function OrdersToolbar({
  totalCount,
  statusCounts,
  activeStatus,
  setActiveStatus,
  search,
  setSearch,
  range,
  setRange,
}) {
  return (
    <Paper
      variant="outlined"
      elevation={0}
      className="mt-6 rounded-2xl border-line bg-white p-4 dark:bg-section"
    >
      <Stack
        direction={{ xs: "column", lg: "row" }}
        alignItems={{ lg: "center" }}
        justifyContent="space-between"
        className="gap-6 "
      >
        <Stack direction="row" spacing={1}>
          <Chip
            label={`All Orders (${totalCount})`}
            onClick={() => setActiveStatus("All")}
            className={chipClass(activeStatus === "All")}
          ></Chip>
          {Object.entries(statusCounts).map(([status, count]) => (
            <Chip
              key={status}
              label={`${status} (${count})`}
              onClick={() => setActiveStatus(status)}
              className={chipClass(activeStatus === status)}
            />
          ))}
        </Stack>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <TextField
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID"
            className="sm:w-64"
            InputProps={{
              sx: fieldSx,
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon fontSize="small" className="text-muted" />
                </InputAdornment>
              ),
            }}
          />
          <Select
            size="small"
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="sm:w-44"
            sx={{
              ...fieldSx,
              "& .MuiSelect-nativeInput": {
                opacity: "0 !important",
                position: "absolute !important",
                pointerEvents: "none !important",
                width: "100% !important",
                bottom: "0 !important",
                left: "0 !important",
                boxSizing: "border-box",
              },
            }}
          >
            {DATE_RANGES.map((r) => (
              <MenuItem key={r.value} value={r.value}>
                {r.label}
              </MenuItem>
            ))}
          </Select>
        </Stack>
      </Stack>
    </Paper>
  );
}
