import { Box, Skeleton, Stack } from "@mui/material";

export default function CartSkeleton() {
  return (
    <Box className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
      <Stack spacing={2}>
        {[1, 2, 3].map((n) => (
          <Skeleton
            key={n}
            variant="rounded"
            height={108}
            className="rounded-xl"
          />
        ))}
      </Stack>
      <Skeleton variant="rounded" height={420} className="rounded-2xl" />
    </Box>
  );
}