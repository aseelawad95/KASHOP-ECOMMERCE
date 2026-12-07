import { CURRENCY } from "./CartConstants";


export const formatMoney = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY,
  }).format(value ?? 0);


export const normalizeItem = (item) => ({
  productId: item.productId ?? item.id,
  name: item.name ?? item.productName ?? "",
  details: item.details ?? item.description ?? "",
  price: item.price ?? 0,
  quantity: item.count ?? item.quantity ?? 1,
  image: item.img ?? item.image ?? "",
});


export const getProductImage = (product) =>
  product?.mainImage ??
  product?.img ??
  product?.image ??
  product?.images?.[0] ??
  "";

export const getDeliveryDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
};