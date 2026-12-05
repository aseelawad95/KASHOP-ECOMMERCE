import { Chip } from "@mui/material";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { STATUS_STYLES, DEFAULT_STATUS_STYLE } from "./Constant";


export default function OrderStatusBadge({ status }) {
  return (
    <Chip
      size="small"
      label={status}
      icon={<FiberManualRecordIcon className="size-2 text-current" />}
      className={`ml-auto font-semibold ${
        STATUS_STYLES[status] ?? DEFAULT_STATUS_STYLE
      }`}
    />
  );
}