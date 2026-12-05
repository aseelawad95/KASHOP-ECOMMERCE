export const CURRENCY = "USD"; 

export const EMPTY_ORDERS = [];

export const DATE_RANGES = [
  { value: "30d", label: "Last 30 days", days: 30 },
  { value: "6m", label: "Last 6 months", days: 182 },
  { value: "1y", label: "Last year", days: 365 },
  { value: "all", label: "All time", days: null },
];


export const STATUS_STYLES = {
  Active: "bg-brand/15 text-brand",
  Pending: "bg-gold/15 text-gold",
  Processing: "bg-gold/15 text-gold",
  InTransit: "bg-brand/15 text-brand",
  Shipped: "bg-brand/15 text-brand",
  Delivered: "bg-section text-muted",
  Cancelled: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
};
export const DEFAULT_STATUS_STYLE = "bg-section text-muted";

export const TRACKABLE = ["InTransit", "Shipped"];
export const CANCELLABLE = ["Active", "Pending", "Processing"];
export const REORDERABLE = ["Delivered"];

export const fieldSx = {
  fontSize: 14,
  borderRadius: "12px",
  backgroundColor: "var(--page)",
  color: "var(--ink)",
  "& fieldset": { borderColor: "var(--line)" },
  "&:hover fieldset": { borderColor: "var(--brand) !important" },
  "&.Mui-focused fieldset": { borderColor: "var(--brand) !important" },
};