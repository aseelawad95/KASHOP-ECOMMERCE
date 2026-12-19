import { Avatar, Card, CardActionArea, Typography } from "@mui/material";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import { Link } from "react-router";

export default function BrandsItem({ brands: brand }) {
  const { name, image } = brand;

  const count = brand.productsCount ?? brand.products?.length;

  return (
    <Card
      elevation={0}
      className="rounded-xl border border-line shadow-sm transition-shadow hover:shadow-md"
    >
      <CardActionArea
        component={Link}
        to={`/Brands/${brand.id}`}
        className="flex h-full flex-col items-center gap-2 px-3 py-5 text-center sm:py-6"
      >
        <Avatar
          src={image}
          alt={name}
          className="h-12 w-12 bg-field text-brand sm:h-14 sm:w-14"
        >
          <CategoryOutlinedIcon />
        </Avatar>

        <Typography
          variant="subtitle2"
          className="w-full truncate text-sm font-bold text-ink"
        >
          {name}
        </Typography>

        {typeof count === "number" && (
          <Typography variant="caption" className="text-[11px] text-muted">
            {count} Products
          </Typography>
        )}
      </CardActionArea>
    </Card>
  );
}