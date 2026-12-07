import { Button, Chip, Stack,Typography } from "@mui/material";
import RemoveShoppingCartOutlinedIcon from "@mui/icons-material/RemoveShoppingCartOutlined";

export default function CartListHeader({ count, onClear }) {
  return (
    <Stack direction='row' alignItems="center" justifyContent="space-between" className='w-full justify-between'>
        <Stack direction="row" alignItems="center" useFlexGap className="gap-2">
            <Typography
          variant="h6"
          component="h2"
          className="text-lg font-semibold text-ink"
        >
          Review Bag Items
        </Typography>
        <Chip size='small' label={count}
        className='h-5 bg-glow/60 text-xs font-bold text-brand px-2 py-3'>
        </Chip>
        </Stack>
        <Button
        onClick={onClear}
        startIcon={<RemoveShoppingCartOutlinedIcon fontSize="small" />}
        className='text-xs font-semibold normal-case text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10'
        >
             Clear cart
        </Button>
    </Stack>
  )
}
