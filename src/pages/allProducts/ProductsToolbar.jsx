import { Box, Button, NativeSelect, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import GridViewIcon from '@mui/icons-material/GridView';
import ViewListIcon from '@mui/icons-material/ViewList';
import TuneIcon from '@mui/icons-material/Tune';
import { SORT_OPTIONS } from './productUtils';

const SELECT_SX = {
  minWidth: 160,
  px: 1.5,
  py: 0.5,
  borderRadius: '10px',
  fontSize: '0.875rem',
  '& select': { py: 0.5, pr: '28px !important' },
};

export default function ProductsToolbar({
  resultsCount,
  totalCount,
  sort,
  onSortChange,
  view,
  onViewChange,
  onOpenFilters,
}) {
  return (
    <Box className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-section p-3">
      <Box className="flex items-baseline gap-2">
        <Typography className="font-bold text-ink">{resultsCount} Results</Typography>
        <Typography variant="caption" className="hidden text-muted sm:block">
          filtered from {totalCount} total products
        </Typography>
      </Box>

      <Box className="flex items-center gap-3">
        <Button
          size="small"
          variant="outlined"
          startIcon={<TuneIcon />}
          onClick={onOpenFilters}
          className="border-line text-ink lg:hidden"
        >
          Filters
        </Button>

        <Box className="hidden items-center gap-2 sm:flex">
          <Typography variant="caption" className="text-muted">
            Sort by:
          </Typography>
          <NativeSelect
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            disableUnderline
            className="bg-field text-ink p-1"
            sx={SELECT_SX}
            inputProps={{ 'aria-label': 'Sort products' }}
          >
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value} className="bg-section text-ink">
                {label}
              </option>
            ))}
          </NativeSelect>
        </Box>

        <ToggleButtonGroup
          exclusive
          size="small"
          value={view}
          onChange={(_, next) => next && onViewChange(next)}
          className="bg-field"
        >
          <ToggleButton value="grid" className="border-none text-muted">
            <GridViewIcon fontSize="small" />
          </ToggleButton>
          <ToggleButton value="list" className="border-none text-muted">
            <ViewListIcon fontSize="small" />
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Box>
  );
}