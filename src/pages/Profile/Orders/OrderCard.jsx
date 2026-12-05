import { Avatar, Button, Paper, Stack, Typography } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import OrderStatusBadge from "./OrderStatusBadge";
import { formatDate, formatMoney } from "./Utils";
import { REORDERABLE, TRACKABLE } from "./Constant";



function MetaItem({ label, value, bold = false }) {
  return (
    <Stack spacing={0.25}>
      <Typography
        component="span"
        className="text-[10px] font-semibold uppercase tracking-wide text-muted"
      >
        {label}
      </Typography>
      <Typography
        component="span"
        className={`text-sm text-ink ${bold ? "font-bold" : "font-medium"}`}
      >
        {value}
      </Typography>
    </Stack>
  );
}

const primaryBtn =
  "rounded-lg bg-brand py-2.5 font-semibold normal-case text-white hover:bg-brand/90";

export default function OrderCard({ order }) {
  const { id, orderDate, amountPaid, paymentStatus, status } = order;

  return (
    <Paper
      component="article"
      variant="outlined"
      elevation={0}
      className="overflow-hidden rounded-2xl border-line bg-white dark:bg-section"
    >
      {/* Header */}
      <Stack
        component="header"
        direction="row"
        alignItems="center"
        className="flex-wrap gap-x-10 gap-y-3 border-b border-line bg-field/50 px-5 py-4"
      >
        <MetaItem label="Order placed" value={formatDate(orderDate)} />
        <MetaItem label="Total" value={formatMoney(amountPaid)} bold />
        <MetaItem label="Order ID" value={`#${id}`} />
        <OrderStatusBadge status={status} />
      </Stack>

      {/* Body */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ sm: "center" }}
        justifyContent="space-between"
        className="gap-5 p-5"
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            variant="rounded"
            className="size-16 rounded-lg border border-line bg-field text-brand"
          >
            <ReceiptLongOutlinedIcon />
          </Avatar>
          <Stack spacing={0.25}>
            <Typography
              variant="subtitle1"
              component="h3"
              className="text-[15px] font-semibold text-ink"
            >
              Order #{id}
            </Typography>
            <Typography variant="body2" className="text-muted">
              Paid {formatMoney(amountPaid)}
              {paymentStatus ? ` · ${paymentStatus}` : ""}
            </Typography>
          </Stack>
        </Stack>

        {/* Actions */}
        <Stack spacing={1} className="w-full sm:w-52">
          {TRACKABLE.includes(status) && (
            <Button
              variant="contained"
              disableElevation
              startIcon={<LocalShippingOutlinedIcon />}
              className={primaryBtn}
            >
              Track Shipment
            </Button>
          )}

          {REORDERABLE.includes(status) && (
            <Button variant="contained" disableElevation className={primaryBtn}>
              Buy Again
            </Button>
          )}

          
        </Stack>
      </Stack>
    </Paper>
  );
}