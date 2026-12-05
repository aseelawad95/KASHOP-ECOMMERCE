import { useMemo, useState } from "react";
import { parseDate } from './Utils';
import { DATE_RANGES } from './Constant';

const DAY_MS = 24 * 60 * 60 * 1000;

export default function useOrdersFilter(orders) {
  const [activeStatus, setActiveStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [range, setRange] = useState("6m");
  const [now] = useState(() => Date.now());

  const statusCounts = useMemo(
    () =>
      orders.reduce((acc, order) => {
        acc[order.status] = (acc[order.status] ?? 0) + 1;
        return acc;
      }, {}),
    [orders]
  );

  const filteredOrders = useMemo(() => {
    const selected = DATE_RANGES.find((r) => r.value === range);
    const minTime = selected?.days ? now - selected.days * DAY_MS : null;
    const query = search.trim().replace("#", "");

    return orders
      .filter((o) => activeStatus === "All" || o.status === activeStatus)
      .filter((o) => !minTime || parseDate(o.orderDate).getTime() >= minTime)
      .filter((o) => !query || String(o.id).includes(query))
      .sort((a, b) => parseDate(b.orderDate) - parseDate(a.orderDate));
  }, [orders, activeStatus, range, search, now]);

  return {
    filteredOrders,
    statusCounts,
    activeStatus,
    setActiveStatus,
    search,
    setSearch,
    range,
    setRange,
  };
}