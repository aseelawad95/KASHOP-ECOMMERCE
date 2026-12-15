import { useState } from "react";
import {
  Avatar,
  Badge,
  Box,
  Button,
  IconButton,
  InputBase,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import PersonIcon from "@mui/icons-material/Person";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { useAuthStore } from "./../Store/useAuthStore";
import { useThemeStore } from "../Store/themeStore";
import { useLanguageStore } from "../Store/useLanguageStore";
import useDebouncedCallback from "../hooks/useDebouncedCallback";
import { useTranslation } from "react-i18next";

const PRODUCTS_PATH = "/allProducts";

export default function Navbar() {
  const token = useAuthStore((state) => state.token);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);
  const {t} = useTranslation();

  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  const language = useLanguageStore((state) => state.lang);

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";

  const [draft, setDraft] = useState(null);
  const inputValue = draft ?? urlSearch;

  const applySearch = (value) => {
    const trimmed = value.trim();
    const onProductsPage = location.pathname === PRODUCTS_PATH;

    if (trimmed === urlSearch) return;
    if (!onProductsPage && !trimmed) return;

    const params = new URLSearchParams(onProductsPage ? searchParams : undefined);
    if (trimmed) params.set("search", trimmed);
    else params.delete("search");
    params.set("page", "1");

    navigate(
      { pathname: PRODUCTS_PATH, search: params.toString() },
      { replace: onProductsPage }
    );
  };

  const debouncedApply = useDebouncedCallback(applySearch, 500);

  const handleChange = (e) => {
    const value = e.target.value;
    setDraft(value);
    debouncedApply(value);
  };

  const handleClear = () => {
    setDraft("");
    applySearch("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") applySearch(inputValue);
  };

  const handleLogout = () => {
    useAuthStore.getState().logout();
    window.location.href = "/login";
  };

  return (
    <Box
      component="nav"
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-page/80 backdrop-blur-md"
    >
      <Box className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3 lg:px-8">
        <Box className="flex items-center gap-6">
          <a href="/" className="text-xl font-bold text-brand">
            {t('navbar.brand')}
          </a>

          <Box className="hidden items-center gap-2 md:flex">
            <Button
              component={Link}
              to="/"
              disableElevation
              className="rounded-lg bg-section px-4 py-2 text-sm font-semibold normal-case text-ink"
            >
              {t('navbar.home')}
            </Button>
            <Button
              component={Link}
              to={PRODUCTS_PATH}
              className="rounded-lg px-4 py-2 text-sm font-medium normal-case text-muted hover:bg-section"
            >
              {t('navbar.products')}
            </Button>
          </Box>
        </Box>

        <Box className="hidden w-full max-w-md items-center gap-3 rounded-xl bg-field px-4 py-2 shadow-sm md:flex">
          <SearchIcon className="text-muted" fontSize="small" />
          <InputBase
            value={inputValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={t("navbar.searchPlaceholder")}
            className="w-full text-sm text-ink"
            inputProps={{ "aria-label": "search products" }}
          />
          {inputValue && (
            <IconButton
              size="small"
              onClick={handleClear}
              aria-label="clear search"
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </Box>

        <Box className="flex items-center gap-4">
          <IconButton className="text-ink" component={Link} to="/cart">
            <Badge
              badgeContent={3}
              classes={{
                badge: "bg-brand text-page text-[10px] font-semibold",
              }}
            >
              <ShoppingBagOutlinedIcon fontSize="small" />
            </Badge>
          </IconButton>

          {token ? (
            <Button
              onClick={handleLogout}
              className="text-sm font-semibold normal-case text-brand"
            >
              {t('navbar.logout')}
            </Button>
          ) : (
            <Button
              href="/login"
              className="text-sm font-semibold normal-case text-brand"
            >
              {t('navbar.signIn')}
            </Button>
          )}

          <Avatar
            className="h-9 w-9 bg-brand text-white"
            component={Link}
            to="/profile"
          >
            <PersonIcon fontSize="small" />
          </Avatar>

          <IconButton onClick={toggleMode} className="text-ink">
            {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>

          <IconButton onClick={toggleLanguage} className="text-ink">
            {language === "en" ? "العربيه" : "English"}
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}