import { Box, Breadcrumbs, CircularProgress, Typography } from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import { Link } from "react-router";
import useWishlist from "./../../hooks/useWishlist";
import ProductCard from "./../allProducts/ProductCard";

export default function WishlistPage() {
  const { data, isPending, isError, error } = useWishlist();

  const products = data?.response?.items ?? [];

  console.log("products", products);

  return (
    <Box component="main" className="pt-20 px-4">
      <Breadcrumbs
        separator={<NavigateNextIcon sx={{ fontSize: 16 }} />}
        className="mb-3 text-muted"
      >
        <Link
          to="/"
          className="flex items-center gap-1 text-xs text-muted hover:text-brand hover:underline"
        >
          <HomeOutlinedIcon sx={{ fontSize: 14 }} />
          Home
        </Link>
        <Typography className="text-xs font-semibold text-ink">
          Wishlist
        </Typography>
      </Breadcrumbs>

      <Typography className="text-2xl font-bold">My Wishlist</Typography>

      {isPending && (
        <Box className="flex justify-center py-10">
          <CircularProgress />
        </Box>
      )}

      {isError && (
        <Typography color="error" className="py-6">
          {error?.message || "Something went wrong"}
        </Typography>
      )}

      {!isPending && !isError && products.length === 0 && (
        <Typography className="py-6 text-muted">
          Your wishlist is empty.
        </Typography>
      )}

      {!isPending && !isError && products.length > 0 && (
        <Box className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.productId}
              product={product}
              forceInWishlist
            />
          ))}
        </Box>
      )}
    </Box>
  );
}
