import { useCallback, useMemo, useState } from 'react';

const INITIAL_FILTERS = {
  categories: [],
  maxPrice: null,
  minRating: 0,
  preferences: [],
  sort: 'featured',
};

const toggleItem = (list, item) =>
  list.includes(item) ? list.filter((i) => i !== item) : [...list, item];

export default function useProductFilters(products) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const setFilter = useCallback(
    (key, value) => setFilters((prev) => ({ ...prev, [key]: value })),
    []
  );

  const toggleCategory = useCallback(
    (id) => setFilters((prev) => ({ ...prev, categories: toggleItem(prev.categories, id) })),
    []
  );

  const togglePreference = useCallback(
    (key) => setFilters((prev) => ({ ...prev, preferences: toggleItem(prev.preferences, key) })),
    []
  );

  const resetFilters = useCallback(
    () => setFilters((prev) => ({ ...INITIAL_FILTERS, sort: prev.sort })),
    []
  );

  const categoryCounts = useMemo(
    () =>
      products.reduce((acc, p) => {
        acc[p.categoryId] = (acc[p.categoryId] ?? 0) + 1;
        return acc;
      }, {}),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const { categories, maxPrice, minRating, preferences, sort } = filters;

    const result = products.filter(
      (p) =>
        (categories.length === 0 || categories.includes(p.categoryId)) &&
        (maxPrice === null || p.price <= maxPrice) &&
        p.rating >= minRating &&
        preferences.every((key) => p[key])
    );

    const sorters = {
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
    };

    return sorters[sort] ? [...result].sort(sorters[sort]) : result;
  }, [products, filters]);

  return {
    filters,
    setFilter,
    toggleCategory,
    togglePreference,
    resetFilters,
    categoryCounts,
    filteredProducts,
  };
}