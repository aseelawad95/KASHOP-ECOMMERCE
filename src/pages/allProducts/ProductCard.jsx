import { useState } from 'react';
import { Box, Button, Card, CardMedia, IconButton, Rating, Typography } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { formatPrice } from './productUtils';

export default function ProductCard({ product, view = 'grid', onAddToCart = () => {} }) {
  const [liked, setLiked] = useState(false);
  const isList = view === 'list';
  const { name, image, price, oldPrice, isSale, rating, reviewsCount, categoryName } = product;

  return (
    <Card
      elevation={0}
      className={`flex overflow-hidden rounded-xl border border-line bg-section ${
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
          size="small"
          onClick={() => setLiked((prev) => !prev)}
          className="absolute right-3 top-3 bg-section/90 text-ink hover:bg-section"
        >
          {liked ? (
            <FavoriteIcon sx={{ fontSize: 18 }} color="error" />
          ) : (
            <FavoriteBorderIcon sx={{ fontSize: 18 }} />
          )}
        </IconButton>
      </Box>

      <Box className="flex flex-1 flex-col p-4">
        <Typography className="text-[10px] font-semibold uppercase tracking-wide text-muted">
          {categoryName}
        </Typography>

        <Typography className="mt-1 font-semibold text-ink">{name}</Typography>

        <Box className="mt-1 flex items-center gap-1">
          <Rating value={rating} precision={0.1} size="small" readOnly />
          <Typography variant="caption" className="text-muted">
            {rating.toFixed(1)} ({reviewsCount})
          </Typography>
        </Box>

        <Box className="mt-2 flex items-baseline gap-2">
          <Typography className="font-bold text-ink">{formatPrice(price)}</Typography>
          {isSale && (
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
          onClick={() => onAddToCart(product)}
          className={`mt-4 rounded-lg bg-brand py-2 text-page normal-case hover:brightness-110 ${
            isList ? 'sm:w-fit' : ''
          } mt-auto`}
        >
          Add to Cart
        </Button>
      </Box>
    </Card>
  );
}