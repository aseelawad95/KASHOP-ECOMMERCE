import {
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  Drawer,
  FormControlLabel,
  Radio,
  RadioGroup,
  Slider,
  Typography,
} from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import StarIcon from '@mui/icons-material/Star';
import { PREFERENCES, RATING_OPTIONS } from './productUtils';

function Section({ title, children, extra }) {
  return (
    <Box className="py-4">
      <Box className="mb-2 flex items-center justify-between">
        <Typography className="text-sm! font-semibold! text-ink">{title}</Typography>
        {extra}
      </Box>
      {children}
    </Box>
  );
}

function FiltersPanel({
  categories,
  categoryCounts,
  priceMax,
  filters,
  setFilter,
  toggleCategory,
  togglePreference,
  resetFilters,
}) {
  const priceValue = filters.maxPrice ?? priceMax;
  const priceLabel = `$0 - $${priceValue}${filters.maxPrice === null ? '+' : ''}`;

  return (
    <Box className="rounded-xl border border-line bg-section px-5 py-5 text-ink">
      {/* Title */}
      <Box className="flex items-center justify-between pb-4">
        <Box className="flex items-center gap-2">
          <TuneIcon fontSize="small" className="text-brand" />
          <Typography className="font-bold text-ink">Filters</Typography>
        </Box>
        <Button
          size="small"
          color="inherit"
          onClick={resetFilters}
          className="min-w-0 text-xs text-muted"
        >
          Clear filters
        </Button>
      </Box>
      <Divider className="border-line!" />

      {/* Categories */}
      <Section title="Categories">
        <Box className="flex flex-col">
          {categories.map((cat) => (
            <Box key={cat.id} className="flex items-center justify-between">
              <FormControlLabel
                className="m-0 flex-1"
                control={
                  <Checkbox
                    size="small"
                    checked={filters.categories.includes(cat.id)}
                    onChange={() => toggleCategory(cat.id)}
                  />
                }
                label={<span className="text-sm text-muted p-1">{cat.name}</span>}
              />
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-field px-1.5 text-[11px] text-muted">
                {categoryCounts[cat.id] ?? 0}
              </span>
            </Box>
          ))}
        </Box>
      </Section>
      <Divider className="border-line!" />

      {/* Price */}
      <Section
        title="Price Range"
        extra={
          <Chip
            size="small"
            label={priceLabel}
            className="bg-glow text-xs font-semibold text-brand p-1"
          />
        }
      >
        <Box className="px-1">
          <Slider
            size="small"
            min={0}
            max={priceMax}
            step={Math.max(1, Math.round(priceMax / 30))}
            value={priceValue}
            onChange={(_, value) => setFilter('maxPrice', value >= priceMax ? null : value)}
          />
          <Box className="flex justify-between text-[11px] text-muted">
            <span>$0</span>
            <span>${Math.round(priceMax / 2)}</span>
            <span>${priceMax}+</span>
          </Box>
        </Box>
      </Section>
      <Divider className="border-line!" />

      {/* Reviews */}
      <Section title="Customer Reviews" className='gap-1'>
        <RadioGroup
          value={filters.minRating}
          onChange={(e) => setFilter('minRating', Number(e.target.value))}
        >
          {RATING_OPTIONS.map(({ value, label }) => (
            <FormControlLabel
              key={value}
              value={value}
              className="m-0"
              control={<Radio size="small" />}
              label={
                <span className="flex items-center gap-2 text-sm text-muted m-1">
                  {label}
                  {value > 0 && <StarIcon className="text-gold" sx={{ fontSize: 14 ,}} />}
                </span>
              }
            />
          ))}
        </RadioGroup>
      </Section>
      <Divider className="border-line!" />

      {/* Preferences */}
      <Section title="Preferences">
        <Box className="flex flex-wrap gap-2">
          {PREFERENCES.map(({ key, label }) => {
            const active = filters.preferences.includes(key);
            return (
              <Chip
                key={key}
                size="small"
                label={label}
                clickable
                color={active ? 'primary' : 'default'}
                onClick={() => togglePreference(key)}
                className={active ? '' : 'bg-field text-muted px-1'}
              />
            );
          })}
        </Box>
      </Section>
    </Box>
  );
}

export default function FiltersSidebar({ open, onClose, ...panelProps }) {
  return (
    <>
      <Box component="aside" className="hidden w-64 shrink-0 lg:block xl:w-72">
        <FiltersPanel {...panelProps} />
      </Box>

      <Drawer
        open={open}
        onClose={onClose}
        className="lg:hidden"
        slotProps={{ paper: { className: 'w-80! max-w-[90vw] bg-page! p-3' } }}
      >
        <FiltersPanel {...panelProps} />
      </Drawer>
    </>
  );
}