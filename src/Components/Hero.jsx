import {
  Box,
  Button,
  Card,
  CardMedia,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import RecyclingRoundedIcon from "@mui/icons-material/RecyclingRounded";
import heroImage from "../assets/hero_1.png";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <Box
      component="section"
      className="w-full overflow-x-hidden bg-page bg-[radial-gradient(circle_at_100%_0%,var(--glow),transparent_35%)] px-3 pb-3 pt-[68px] sm:px-4 sm:pb-4 sm:pt-[76px] lg:px-5 lg:pb-5 lg:pt-[76px]"
    >
      <Box className="mx-auto w-full max-w-[1600px] rounded-2xl border border-line bg-section p-5 shadow-sm sm:p-8 lg:p-7">
        <Box className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_40%] lg:gap-x-12">
          <Stack className="min-w-0 items-center text-center lg:items-start lg:text-left">
            <Chip
              size="small"
              label={t("hero.badge")}
              icon={
                <Box
                  component="span"
                  className="ml-2 inline-block h-2 w-2 rounded-full bg-brand"
                />
              }
              className="max-w-full bg-field text-xs font-medium text-brand [&_.MuiChip-label]:pl-2"
            />

            <Typography
              variant="h1"
              className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[clamp(2.25rem,3.6vw,3.75rem)]"
            >
              {t("hero.titleLine1")} <br className="hidden lg:block" />
              {t("hero.titleLine2")}
            </Typography>

            <Typography
              variant="body1"
              className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg lg:mx-0"
            >
              {t("hero.description")}
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              className="mt-6 w-full justify-center gap-2.5 sm:w-auto lg:justify-start"
            >
              <Button
                variant="contained"
                disableElevation
                endIcon={<ArrowForwardIcon fontSize="small" />}
                className="w-full rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold normal-case text-page hover:brightness-110 sm:w-auto"
              >
                {t("hero.exploreProducts")}
              </Button>

              <Button
                variant="contained"
                disableElevation
                endIcon={<MenuBookOutlinedIcon fontSize="small" />}
                className="w-full rounded-lg bg-field px-5 py-2.5 text-sm font-semibold normal-case text-ink hover:bg-line sm:w-auto"
              >
                {t("hero.ourStory")}
              </Button>
            </Stack>

            <Stack
              direction="row"
              alignItems="center"
              className="mt-8 flex-wrap justify-center gap-x-4 gap-y-2 lg:justify-start"
            >
              <Stack direction="row" alignItems="center" className="gap-1.5">
                <VerifiedRoundedIcon fontSize="small" className="text-brand" />
                <Typography variant="caption" className="text-muted">
                  {t("hero.certifiedBCorp")}
                </Typography>
              </Stack>

              <Box
                component="span"
                className="hidden h-1 w-1 rounded-full bg-line sm:block"
              />

              <Stack direction="row" alignItems="center" className="gap-1.5">
                <RecyclingRoundedIcon fontSize="small" className="text-brand" />
                <Typography variant="caption" className="text-muted">
                  {t("hero.recyclablePackaging")}
                </Typography>
              </Stack>
            </Stack>
          </Stack>

          {/* ============ Image ============ */}
          <Card
            elevation={0}
            className="relative mx-auto aspect-4/5 w-full max-w-sm min-w-0 overflow-hidden rounded-2xl shadow-lg sm:max-w-md lg:mr-0! lg:ml-auto! lg:max-w-[520px]"
          >
            <CardMedia
              component="img"
              image={heroImage}
              alt="The Terra Vessel Series teapot"
              className="h-full w-full object-cover"
            />

            <Paper
              elevation={0}
              className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl bg-section/95 px-4 py-3 text-ink backdrop-blur"
            >
              <Box className="min-w-0 text-left">
                <Typography
                  variant="caption"
                  className="block text-[10px] font-medium uppercase tracking-wider text-muted"
                >
                  {t("hero.featuredRelease")}
                </Typography>
                <Typography
                  variant="subtitle1"
                  className="truncate text-sm font-semibold text-ink sm:text-base"
                >
                  {t("hero.featuredName")}
                </Typography>
              </Box>
              <Typography
                variant="h6"
                component="span"
                className="shrink-0 text-base font-bold text-brand sm:text-lg"
              >
                $84.00
              </Typography>
            </Paper>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}