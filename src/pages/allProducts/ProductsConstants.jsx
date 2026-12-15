export const PRICE_STEP = 10;

export const RATING_OPTIONS = [
  { value: 0, label: "All ratings", showStar: false },
  { value: 4.8, label: "4.8+ Stars", showStar: true },
  { value: 4.5, label: "4.5+ Stars", showStar: true },
];

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "priceAsc", label: "Price: Low to High" },
  { value: "priceDesc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export const DEFAULT_FILTERS = {
  categoryKeys: [],
  maxPrice: null,
  minRate: 0,
};

export const GRID_CLASSES = {
  grid: "grid gap-5 sm:grid-cols-2 xl:grid-cols-3",
  list: "grid gap-4",
};

export const controlSx = {
  color: "var(--muted)",
  "&.Mui-checked": { color: "var(--brand)" },
};

export const sliderSx = {
  color: "var(--brand)",
  "& .MuiSlider-rail": { backgroundColor: "var(--glow)", opacity: 1 },
  "& .MuiSlider-mark": { display: "none" },
  "& .MuiSlider-markLabel": { fontSize: 11, color: "var(--muted)" },
  "& .MuiSlider-thumb": { width: 14, height: 14 },
};

export const selectSx = {
  borderRadius: "10px",
  fontSize: 14,
  fontWeight: 500,
  color: "var(--ink)",
  "& fieldset": { border: "none" },
};