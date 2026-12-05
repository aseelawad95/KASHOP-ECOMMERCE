
import { CURRENCY } from './Constant';

export const parseDate = (value) => new Date(value.slice(0, 23));

export const formatDate = (value) =>
  parseDate(value).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

export const formatMoney = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY,
  }).format(value ?? 0);