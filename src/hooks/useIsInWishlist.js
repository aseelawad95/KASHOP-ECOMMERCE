import useWishlist from "./useWishlist";

const extractList = (data) => {
  const res = data?.response ?? data;

  if (Array.isArray(res)) return res;

  if (res && typeof res === "object") {
    const firstArray = Object.values(res).find(Array.isArray);
    if (firstArray) return firstArray;
  }

  return [];
};

export default function useIsInWishlist(productId) {
  const { data } = useWishlist();

  const list = extractList(data);

  return list.some(
    (item) =>
      String(item.productId ?? item.product?.id ?? item.id) ===
      String(productId)
  );
}