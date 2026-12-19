import { Box, Breadcrumbs, Chip, Container, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

export default function ProductsHeader({ count }) {
  return (
    <Box component="section" className="border-b border-line bg-field">
      <Container maxWidth="xl" className="py-6">
        <Breadcrumbs
          separator={<NavigateNextIcon sx={{ fontSize: 16 }} />}
          className="mb-3 text-muted"
        >
          <Link
            component={RouterLink}
            to="/"
            underline="hover"
            className="flex items-center gap-1 text-xs! text-muted hover:text-brand"
          >
            <HomeOutlinedIcon sx={{ fontSize: 14 }} />
            Home
          </Link>
          <Typography className="text-xs! font-semibold! text-ink">All Products</Typography>
        </Breadcrumbs>

        <Box className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <Box>
            {/* <Typography variant="h4" component="h1" className="font-extrabold text-ink">
              All Products
            </Typography> */}
            <Typography variant="body2" className="mt-1! text-muted">
              Showing {count} thoughtfully engineered essentials for modern daily living.
            </Typography>
          </Box>

          <Chip
            size="small"
            className="w-fit border border-line bg-section text-ink"
            icon={<span className="ml-2 h-2 w-2 rounded-full bg-brand" />}
            label="Eco-certified logistics active"
          />
        </Box>
      </Container>
    </Box>
  );
}