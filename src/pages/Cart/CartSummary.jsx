import {
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import { Link } from "react-router";
import { formatMoney } from "./../Profile/Orders/Utils";

const SHIPPING_FEE = 0;
const ESTIMATED_TAX = 0;

function SummaryRow({ label, children, value, valueClassName = "text-ink" }) {
  return (
    <Stack direction="row" alignItems="center" className="justify-between mt-4">
      <Stack direction="row" alignItems="center" spacing={1}>
        <Typography className="text-sm text-muted">{label}</Typography>
        {children}
      </Stack>
      <Typography className={`text-sm font-semibold ${valueClassName}`}>
        {value}
      </Typography>
    </Stack>
  );
}

export default function CartSummary({ total }) {
  const grandTotal = total + SHIPPING_FEE + ESTIMATED_TAX;

  return (
    <Paper
      elevation={0}
      className="rounded-2xl bg-white p-6 shadow-md dark:bg-section lg:sticky lg:top-24"
    >
      <Typography
        variant="h6"
        component="h2"
        className="mb-4 text-xl font-bold text-ink"
      >
        Order Summary
      </Typography>

      <Divider className="mb-4 border-line" />

      <Stack spacing={1.5}>
        <SummaryRow label="Items Subtotal" value={formatMoney(total)} />

        <SummaryRow
          label="Shipping"
          value={SHIPPING_FEE === 0 ? "FREE" : formatMoney(SHIPPING_FEE)}
          valueClassName="text-brand"
        >
          <Chip
            size="small"
            label="Eco"
            className="h-5 bg-brand/15 text-xs font-semibold text-brand"
          />
        </SummaryRow>

        <SummaryRow label="Estimated Tax" value={formatMoney(ESTIMATED_TAX)}>
          <Tooltip title="Final tax is calculated at checkout">
            <InfoOutlinedIcon className="size-3.5 text-muted" />
          </Tooltip>
        </SummaryRow>

        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          className="rounded-lg bg-field px-3 py-2.5"
        >
          <SpaOutlinedIcon className="size-4 text-brand" />
          <Typography className="text-xs text-muted">
            100% Carbon-neutral ground delivery
          </Typography>
        </Stack>
      </Stack>

      <Stack className="mt-6 gap-1">
        <Stack
          direction="row"
          alignItems="flex-end"
          
          className="flex-wrap gap-2 justify-between"
        >
          <Typography className="text-lg font-bold text-ink">
            Total Amount
          </Typography>
          <Typography
            component="span"
            className="text-2xl font-extrabold leading-none text-ink"
          >
            {formatMoney(grandTotal)}
          </Typography>
        </Stack>
        <Typography className="text-xs text-muted">
          Including all standard local fees
        </Typography>
      </Stack>

      <Button
        component={Link}
        to="/checkout"
        variant="contained"
        disableElevation
        fullWidth
        endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
        className="mt-5 rounded-xl bg-brand py-3 text-sm font-bold normal-case text-white hover:bg-brand/90"
      >
        Place Order ({formatMoney(grandTotal)})
      </Button>
    </Paper>
  );
}