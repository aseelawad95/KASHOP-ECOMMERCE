import { Link } from "react-router";
import { Breadcrumbs, Typography } from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { useTranslation } from 'react-i18next';

export default function PageBreadcrumbs({ current }) {
  const {t} = useTranslation();
  return (
    <Breadcrumbs
      separator={<NavigateNextIcon fontSize="small" className="text-slate-400" />}
      aria-label="breadcrumb"
      className="mb-8"
    >
      <Link
        to="/"
        className="flex items-center gap-1 text-sm text-slate-500 transition-colors hover:text-[#0f6b5a]"
      >
        <HomeOutlinedIcon fontSize="small" />
        {t('navbar.home')}
      </Link>
      <Typography className="text-sm font-semibold text-[#1b2233]">
        {current}
      </Typography>
    </Breadcrumbs>
  );
}