export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export const RATING_OPTIONS = [
  { value: 0, label: 'All ratings' },
  { value: 4.8, label: '4.8+ Stars' },
  { value: 4.5, label: '4.5+ Stars' },
];

export const PREFERENCES = [
  { key: 'inStock', label: 'In Stock' },
  { key: 'zeroCarbon', label: 'Zero Carbon' },
  { key: 'freeShipping', label: 'Free Shipping' },
];

export const formatPrice = (value) => `$${Number(value).toFixed(2)}`;

export const toArray = (response) => {
  if (Array.isArray(response)) return response;
  return response?.data ?? response?.items ?? [];
};

export const getPriceMax = (products) => {
  const max = Math.max(0, ...products.map((p) => p.price));
  return Math.max(100, Math.ceil(max / 50) * 50);
};

export const normalizeProduct = (product, categories) => {
  const rawName = product.categoryName ?? product.category?.name ?? product.category;
  const rawId = product.categoryId ?? product.category?.id ?? product.category_id;

  const matched =
    categories.find((c) => String(c.id) === String(rawId)) ??
    categories.find((c) => c.name === rawName);

  const basePrice = Number(product.price ?? 0);
  const finalPrice = Number(product.finalPrice ?? 0);

  const hasDiscount = finalPrice > 0 && finalPrice < basePrice;
  const price = hasDiscount ? finalPrice : basePrice;
  const rawOldPrice = hasDiscount
    ? basePrice
    : product.oldPrice ?? product.originalPrice ?? null;

  return {
    id: product.id ?? product.productId,
    name: product.name ?? product.productName,
    image: product.image ?? product.mainImage ?? product.imageUrl ?? '',
    price,
    oldPrice: rawOldPrice ? Number(rawOldPrice) : null,
    isSale: Boolean(rawOldPrice) && Number(rawOldPrice) > price,
    rate: Number(product.rate ?? product.rating ?? product.averageRating ?? 0),
    rating: Number(product.rate ?? product.rating ?? product.averageRating ?? 0),
    reviewsCount: Number(product.reviewsCount ?? product.reviewCount ?? 0),
    categoryId: matched?.id ?? rawId,
    categoryName: matched?.name ?? rawName ?? '',
    inStock: product.inStock ?? true,
    zeroCarbon: product.zeroCarbon ?? false,
    freeShipping: product.freeShipping ?? false,
    isInWishlist: Boolean(product.isInWishlist),
  };
};