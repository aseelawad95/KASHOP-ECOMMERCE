import { Box, Button, Card, CardMedia, IconButton, Rating, Typography } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { formatPrice } from './productUtils';
import { useNavigate } from "react-router";
import useAddToCart from "../../hooks/useAddToCart";
import useToggleWishlist from "../../hooks/useToggleWishlist";
import useIsInWishlist from "../../hooks/useIsInWishlist";
import { useAuthStore } from './../../Store/useAuthStore';

export default function ProductCard({ product, view = 'grid', forceInWishlist = false }) {
  const token = useAuthStore((state) => state.token);
  const navigate = useNavigate();

  const isList = view === 'list';
  const { name, image, categoryName } = product;

  // الـ wishlist بترجّع productId، وصفحة المنتجات بترجّع id
  const productId = product.id ?? product.productId;

  const inWishlist = useIsInWishlist(productId);
  const isInWishlist = forceInWishlist || inWishlist;

  // لو في finalPrice (بعد الخصم) هو السعر الحالي، والأصلي بينعرض مشطوب
  const hasDiscount =
    product.finalPrice !== undefined && product.finalPrice < product.price;
  const price = product.finalPrice ?? product.price;
  const oldPrice = hasDiscount ? product.price : product.oldPrice;
  const isSale = product.isSale ?? hasDiscount;

  const inStock = product.inStock !== false;

  const rating = Number(product.rate ?? product.rating) || 0;
  const reviewsCount = product.reviewsCount;

  const { mutate: addToCart, isPending: addingToCartPending } = useAddToCart();
  const { mutate: toggleWishlist, isPending: togglingWishlist } = useToggleWishlist();

  const goToDetails = () => {
    navigate(`/products/${productId}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!token) {
      navigate("/login");
      return;
    }
    addToCart(productId);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    if (!token) {
      navigate("/login");
      return;
    }
    toggleWishlist(productId);
  };

  return (
    <Card
      onClick={goToDetails}
      elevation={0}
      className={`flex cursor-pointer overflow-hidden rounded-xl border border-line ${
        isList ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      <Box className={`relative shrink-0 ${isList ? 'sm:w-64' : ''}`}>
        <CardMedia
          component="img"
          image={image}
          alt={name}
          className={`w-full object-cover ${isList ? 'h-52 sm:h-full' : 'aspect-4/3'}`}
        />

        {isSale && (
          <span className="absolute left-3 top-3 rounded bg-amber-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
            Sale
          </span>
        )}

        <IconButton
          onClick={handleToggleWishlist}
          disabled={togglingWishlist}
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            width: 32,
            height: 32,
            zIndex: 2,
            bgcolor: "rgba(255,255,255,0.9)",
            "&:hover": { bgcolor: "#fff" },
          }}
        >
          {isInWishlist ? (
            <FavoriteIcon sx={{ fontSize: 18, color: "#ef4444" }} />
          ) : (
            <FavoriteBorderIcon sx={{ fontSize: 18, color: "#333" }} />
          )}
        </IconButton>
      </Box>

      <Box className="flex flex-1 flex-col p-4">
        {categoryName && (
          <Typography className="text-[10px] font-semibold uppercase tracking-wide text-muted">
            {categoryName}
          </Typography>
        )}

        <Typography className="mt-1 font-semibold text-ink">{name}</Typography>

        <Box className="mt-1 flex items-center gap-1">
          <Rating value={rating} precision={0.5} size="small" readOnly />
          <Typography variant="caption" className="text-muted">
            {rating.toFixed(1)}
            {reviewsCount > 0 && ` (${reviewsCount})`}
          </Typography>
        </Box>

        <Box className="mt-2 flex items-baseline gap-2">
          <Typography className="font-bold text-ink">{formatPrice(price)}</Typography>
          {isSale && oldPrice && (
            <Typography variant="caption" className="text-muted line-through">
              {formatPrice(oldPrice)}
            </Typography>
          )}
        </Box>

        <Button
          fullWidth={!isList}
          variant="contained"
          disableElevation
          startIcon={<AddShoppingCartIcon />}
          onClick={handleAddToCart}
          disabled={!inStock || addingToCartPending}
          className={`mt-4 rounded-lg bg-brand py-2 text-page normal-case hover:brightness-110 disabled:bg-field disabled:text-muted ${
            isList ? 'sm:w-fit' : ''
          } mt-auto`}
        >
          {addingToCartPending ? "Adding..." : "Add To Cart"}
        </Button>
      </Box>
    </Card>
  );
}