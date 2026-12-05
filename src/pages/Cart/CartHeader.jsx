import { Box, Chip, Typography } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import PageBreadcrumbs from './../../Components/PageBreadcrumbs';

export default function CartHeader() {
  return (
    <Box>
      <PageBreadcrumbs current="Shopping Bag" />

      <Box className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <Box>
          <Box className="flex flex-wrap items-center gap-3">
            <Typography
              variant="h4"
              component="h1"
              className="text-3xl! font-bold sm:text-4xl!"
            >
              Shopping Cart
            </Typography>
            <Chip
              label="IN STOCK"
              size="small"
              className="bg-[#7ff3df]! text-[10px]! font-bold! text-[#006b5f]!"
            />
          </Box>

          <Typography className="mt-2 text-sm! text-slate-600 sm:text-base!">
            Review your chosen essentials before continuing to secure express
            checkout.
          </Typography>
        </Box>

        <Chip
          icon={
            <LocalShippingOutlinedIcon className="text-[16px]! text-[#006b5f]!" />
          }
          label="Free Climate-Neutral Express Shipping Unlocked"
          size="small"
          className="w-fit bg-[#e6f4f1]! text-xs! font-medium! text-[#006b5f]!"
        />
      </Box>
    </Box>
  );
}