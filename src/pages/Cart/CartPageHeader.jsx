import { Stack,Typography ,Button} from "@mui/material";
import { Link } from 'react-router';
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

export default function CartPageHeader({itemsCount}) {
  return (
    <Stack  
   direction={{ xs: "column", sm: "row" }}
      alignItems={{ xs: "flex-start", sm: "center" }}
      justifyContent="space-between"
      className="w-full gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        
        <Typography
        variant="h4"
        component="h1"
        className="text-3xl font-bold text-ink sm:text-4xl"
      >
        Shopping Cart & Checkout
      </Typography>
      <Stack direction="row" alignItems="center" className="gap-5 pt-4">
        <Typography className="text-sm text-muted">
          {itemsCount} distinct {itemsCount === 1 ? "item" : "items"} selected
        </Typography>
         <Button
          component={Link}
          to={'/'}
          startIcon={<ArrowBackRoundedIcon fontSize="small" />}
          className="p-0 text-sm font-bold normal-case text-brand"
        >
          Continue Shopping
        </Button>
      </Stack>
    </Stack>
  )
}
