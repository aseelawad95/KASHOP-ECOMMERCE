import { useMemo, useState } from "react";
import { Box, Chip, CircularProgress, Typography } from "@mui/material";
import UseProducts from "../../hooks/UseProducts";
import ProductCard from "./ProductCard";

const FILTERS = ["All", "Bestsellers", "New In"];
const PRODUCTS_LIMIT = 8;

export default function Products() {
  const { data, isPending, isError, error } = UseProducts({ limit: PRODUCTS_LIMIT });
  const [filter, setFilter] = useState("All");

  const products = useMemo(() => {
    const items = data?.items ?? [];

    if (filter === "Bestsellers") return [...items].sort((a, b) => b.rate - a.rate);
    if (filter === "New In") return [...items].sort((a, b) => b.id - a.id);
    return items;
  }, [data, filter]);

  if (isPending) {
    return (
      <Box className="flex justify-center bg-page py-16">
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box className="flex justify-center bg-page px-4 py-16">
        <Typography color="error" className="text-center">
          {error?.message || "Something went wrong while loading products."}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="section"
      className="w-full overflow-x-hidden bg-page px-3 py-8 sm:px-4 sm:py-10 lg:px-5 lg:py-12"
    >
      <Box className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-7">
        <Box className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Box>
            <Typography
              variant="caption"
              className="block text-[11px] font-bold uppercase tracking-wider text-brand"
            >
              Editor&rsquo;s Selection
            </Typography>
            <Typography
              variant="h2"
              component="h2"
              className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl"
            >
              Featured &amp; Latest Additions
            </Typography>
          </Box>

          <Box className="flex flex-wrap gap-2">
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <Chip
                  key={item}
                  size="small"
                  label={item}
                  clickable
                  onClick={() => setFilter(item)}
                  className={`px-1 text-xs font-semibold ${
                    active
                      ? "bg-glow text-brand hover:bg-glow"
                      : "border border-line bg-section text-muted hover:bg-field"
                  }`}
                />
              );
            })}
          </Box>
        </Box>

        <Box className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}