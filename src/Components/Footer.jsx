import {
  Box,
  Container,
  Grid,
  Typography,
  ListItem,
  List,
  Link,
} from "@mui/material";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  const columns = [
    {
      title: t("footer.shop.title"),
      links: [
        t("footer.shop.allProducts"),
        t("footer.shop.featuredCollections"),
        t("footer.shop.newArrivals"),
      ],
    },
    {
      title: t("footer.support.title"),
      links: [
        t("footer.support.helpCenter"),
        t("footer.support.orderTracking"),
        t("footer.support.returnsExchanges"),
      ],
    },
    {
      title: t("footer.account.title"),
      links: [
        t("footer.account.signIn"),
        t("footer.account.createAccount"),
        t("footer.account.preferences"),
      ],
    },
    {
      title: t("footer.company.title"),
      links: [
        t("footer.company.aboutUs"),
        t("footer.company.careers"),
        t("footer.company.pressMedia"),
      ],
    },
  ];

  return (
    <Box
      component="footer"
      className="w-full border-t border-line bg-section font-sans"
    >
      <Container className="px-8 py-8">
        <Grid
          container
          columnSpacing={{ xs: 2, sm: 4, md: 8 }}
          rowSpacing={{ xs: 4, md: 4 }}
        >
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography
              component="h2"
              className="mb-3 text-[15px] font-bold leading-none text-brand"
            >
              {t("footer.brand")}
            </Typography>
            <Typography
              component="p"
              className="max-w-47.5 text-xs leading-[1.45] text-muted"
            >
              {t("footer.description")}
            </Typography>
          </Grid>

          {/* Link columns */}
          {columns.map((col) => (
            <Grid key={col.title} size={{ xs: 12, sm: 6, md: 2 }}>
              <Typography
                component="h3"
                className="mb-2 text-[13px] font-semibold leading-none text-ink"
              >
                {col.title}
              </Typography>
              <List disablePadding>
                {col.links.map((label) => (
                  <ListItem key={label} disablePadding className="block">
                    <Link
                      href="#"
                      underline="none"
                      className="text-xs leading-[1.4] text-muted transition-colors hover:text-brand"
                    >
                      {label}
                    </Link>
                  </ListItem>
                ))}
              </List>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}