import { Box, Button, Card, CardMedia, Chip, Typography } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useNavigate } from "react-router";
import useAddToCart from "../../hooks/useAddToCart";
import { useAuthStore } from "./../../Store/useAuthStore";

export default function ProductCard({ product }) {
  const { mutate: addToCart, isPending: addingToCartPending } = useAddToCart();

  const token = useAuthStore((state) => state.token);
  const navigate = useNavigate();
  const { name, image, price, rate, quantity } = product;

  const categoryName = product.categoryName ?? product.category?.name;
  const reviewsCount = product.reviewsCount ?? product.reviews?.length;
  const oldPrice = product.oldPrice;

  const inStock = quantity === undefined || quantity > 0;

  const goToDetails = () => {
    navigate(`/products/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!token) {
      navigate("/login");
      return;
    }
    addToCart(product.id);
  };

  return (
    <Card
      onClick={goToDetails}
      elevation={0}
      className="flex h-full cursor-pointer flex-col rounded-xl border border-line bg-section p-2.5 shadow-sm transition-shadow hover:shadow-md sm:p-3"
    >
      <Box className="relative aspect-square w-full overflow-hidden rounded-lg bg-field">
        <CardMedia
          component="img"
          image={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        {categoryName && (
          <Chip
            size="small"
            label={categoryName}
            className="absolute left-2 top-2 h-5 bg-section/95 text-[10px] font-semibold text-ink sm:left-2.5 sm:top-2.5"
          />
        )}
      </Box>

      <Box className="mt-3 flex grow flex-col">
        <Box className="flex items-center gap-1">
          <StarIcon className="text-sm! text-gold" />
          <Typography variant="caption" className="font-bold text-ink">
            {rate}
          </Typography>
          {typeof reviewsCount === "number" && (
            <Typography variant="caption" className="text-muted">
              ({reviewsCount})
            </Typography>
          )}
        </Box>

        <Typography
          variant="subtitle2"
          className="mt-1.5 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-ink sm:text-[15px]"
        >
          {name}
        </Typography>

        <Box className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-2 pt-3">
          <Box className="flex items-baseline gap-1.5">
            <Typography
              variant="subtitle1"
              className="text-base font-bold text-ink sm:text-lg"
            >
              ${price}
            </Typography>
            {oldPrice && (
              <Typography
                component="span"
                variant="caption"
                className="text-muted line-through"
              >
                ${oldPrice}
              </Typography>
            )}
          </Box>

          <Button
            variant="contained"
            disableElevation
            size="small"
            disabled={!inStock || addingToCartPending}
            onClick={handleAddToCart}
            startIcon={<ShoppingCartOutlinedIcon className="text-base!" />}
            className="rounded-lg bg-brand px-3 py-1 text-xs font-semibold normal-case text-page hover:brightness-110 disabled:bg-field disabled:text-muted"
          >
            {addingToCartPending ? "Adding..." : "Add"}
          </Button>
        </Box>
      </Box>
    </Card>
  );
}