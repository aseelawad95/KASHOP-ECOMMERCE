import { Skeleton, Stack } from "@mui/material";

export default function OrdersSkeleton() {
  return (
    <Stack spacing={2.5}>
      {[1, 2, 3].map((n) => (
        <Skeleton
          key={n}
          variant="rounded"
          height={190}
          className="rounded-2xl"
        />
      ))}
    </Stack>
  );
}