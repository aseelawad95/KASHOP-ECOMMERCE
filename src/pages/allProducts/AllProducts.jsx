import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Alert, Box, Container, Pagination, Skeleton } from '@mui/material';
import UseProducts from './../../hooks/UseProducts';
import UseCategories from './../../hooks/UseCategories';
import ProductsHeader from './ProductsHeader';
import FiltersSidebar from './FiltersSidebar';
import ProductsToolbar from './ProductsToolbar';
import ProductCard from './ProductCard';
import useProductFilters from './useProductFilters';
import { getPriceMax, normalizeProduct, toArray } from './productUtils';

const PAGE_SIZE = 10;

const GRID_CLASS = {
  grid: 'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3',
  list: 'flex flex-col gap-4',
};

export default function AllProducts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [view, setView] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const search = searchParams.get('search') ?? '';
  const page = Number(searchParams.get('page') ?? 1) || 1;

  const {
    data: productsData,
    isPending,
    isError,
    error,
    isPlaceholderData,
  } = UseProducts({ page, limit: PAGE_SIZE, search });
  
  const { data: categoriesData } = UseCategories();

  const categories = useMemo(() => toArray(categoriesData), [categoriesData]);

  const products = useMemo(
    () => toArray(productsData?.items).map((p) => normalizeProduct(p, categories)),
    [productsData, categories]
  );

  const totalCount = productsData?.totalCount ?? 0;
  const totalPages = productsData?.totalPages ?? 1;

  const priceMax = useMemo(() => getPriceMax(products), [products]);

  const {
    filters,
    setFilter,
    toggleCategory,
    togglePreference,
    resetFilters,
    categoryCounts,
    filteredProducts,
  } = useProductFilters(products);


  const handlePageChange = (_event, value) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(value));
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box component="main" className="pt-20">
      <ProductsHeader count={totalCount} />

      <Container maxWidth="xl" className="py-6">
        <Box className="flex items-start gap-6">
          <FiltersSidebar
            open={filtersOpen}
            onClose={() => setFiltersOpen(false)}
            categories={categories}
            categoryCounts={categoryCounts}
            priceMax={priceMax}
            filters={filters}
            setFilter={setFilter}
            toggleCategory={toggleCategory}
            togglePreference={togglePreference}
            resetFilters={resetFilters}
          />

          <Box className="min-w-0 flex-1">
            <ProductsToolbar
              resultsCount={filteredProducts.length}
              totalCount={totalCount}
              sort={filters.sort}
              onSortChange={(value) => setFilter('sort', value)}
              view={view}
              onViewChange={setView}
              onOpenFilters={() => setFiltersOpen(true)}
            />

            {search && (
              <p className="mb-4 text-sm text-muted">
                Results for "<b>{search}</b>" ({totalCount})
              </p>
            )}

            {isError && <Alert severity="error">{error?.message ?? 'Something went wrong'}</Alert>}

            {isPending && (
              <Box className={GRID_CLASS.grid}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} variant="rounded" height={380} />
                ))}
              </Box>
            )}

            {!isPending && !isError && filteredProducts.length === 0 && (
              <Alert severity="info">No products match your filters.</Alert>
            )}

            {!isPending && !isError && (
              <Box
                className={`${GRID_CLASS[view]} transition-opacity ${
                  isPlaceholderData ? 'opacity-60' : 'opacity-100'
                }`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} view={view} />
                ))}
              </Box>
            )}

            {!isError && totalPages > 1 && (
              <Box className="mt-8 flex justify-center">
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={handlePageChange}
                  color="primary"
                  shape="rounded"
                  size="large"
                  disabled={isPlaceholderData}
                />
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}