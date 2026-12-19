import { useState } from "react";
import {
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  InputBase,
  ListItemIcon,
  Menu,
  MenuItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import LanguageIcon from "@mui/icons-material/Language";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "./../Store/useAuthStore";
import { useThemeStore } from "../Store/themeStore";
import { useLanguageStore } from "../Store/useLanguageStore";
import useDebouncedCallback from "../hooks/useDebouncedCallback";
import useCart from "../hooks/useCart";

const PRODUCTS_PATH = "/allProducts";

const NAV_LINKS = [
  { key: "shopAll", label: "Products", to: PRODUCTS_PATH },
  { key: "electronics", label: "Electronics", to: `${PRODUCTS_PATH}?category=electronics` },
  { key: "homeLiving", label: "Home & Living", to: `${PRODUCTS_PATH}?category=home-living` },
  { key: "deals", label: "Deals", to: `${PRODUCTS_PATH}?deals=true` },
];

const badgeBase =
  "text-[10px] font-bold min-w-[18px] h-[18px] px-[5px] leading-none";

const iconBtn =
  "p-2.5 text-brand transition-colors hover:bg-brand/12";

export default function Navbar() {
  const { t } = useTranslation();

  const token = useAuthStore((state) => state.token);
  const mode = useThemeStore((state) => state.mode);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const language = useLanguageStore((state) => state.lang);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);

  const { data: cart } = useCart();
  const cartCount =
    cart?.items?.reduce((sum, item) => sum + item.count, 0) ?? 0;

  const wishlistCount = 0;

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const [draft, setDraft] = useState(null);
  const inputValue = draft ?? urlSearch;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);

  /* ---------------- Search ---------------- */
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
    if (e.key === "Enter") {
      applySearch(inputValue);
      setDrawerOpen(false);
    }
  };

  /* ---------------- Auth ---------------- */
  const handleLogout = () => {
    useAuthStore.getState().logout();
    window.location.href = "/login";
  };

  /* ---------------- Helpers ---------------- */
  const isActive = (to) => {
    if (to.includes("?")) return false;
    return location.pathname === to;
  };

  const closeMenu = () => setMenuAnchor(null);

  const renderSearchBox = (className = "") => (
    <Box
      className={`items-center gap-2 rounded-lg bg-field px-3 py-2 ${className}`}
    >
      <SearchIcon className="text-muted" fontSize="small" />
      <InputBase
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={t("navbar.searchPlaceholder", "Search products...")}
        className="w-full text-sm text-ink"
        inputProps={{ "aria-label": "search products" }}
      />
      {inputValue && (
        <IconButton size="small" onClick={handleClear} aria-label="clear search">
          <CloseIcon fontSize="small" />
        </IconButton>
      )}
    </Box>
  );

  return (
    <>
      <Box
        component="nav"
        className="fixed inset-x-0 top-0 z-50 border-b border-line bg-page/80 backdrop-blur-md"
      >
        <Box className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Box className="flex min-w-0 items-center gap-4 lg:gap-6">
            <Link
              to="/"
              className="shrink-0 text-xl font-extrabold tracking-tight text-brand"
            >
              {t("navbar.brand", "TealMarket")}
            </Link>

            {renderSearchBox("hidden w-56 md:flex lg:w-72")}
          </Box>

          <Box className="ms-auto flex items-center gap-2 sm:gap-3 lg:gap-8">
            <Box className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.key}
                  to={link.to}
                  className={`text-sm font-semibold transition-colors hover:text-brand ${
                    isActive(link.to) ? "text-brand" : "text-ink"
                  }`}
                >
                  {t(`navbar.${link.key}`, link.label)}
                </Link>
              ))}
            </Box>

            {/* Icons */}
            <Box className="flex items-center gap-0.5 sm:gap-1">
              {/* Wishlist */}
              <IconButton
                component={Link}
                to="wishlist"
                aria-label="wishlist"
                className={iconBtn}
              >
                <Badge
                  badgeContent={wishlistCount}
                  classes={{ badge: `${badgeBase} bg-brand text-white` }}
                >
                  <FavoriteIcon fontSize="small" />
                </Badge>
              </IconButton>

              {/* Cart */}
              <IconButton
                component={Link}
                to="/cart"
                aria-label="cart"
                className={iconBtn}
              >
                <Badge
                  badgeContent={cartCount}
                  classes={{ badge: `${badgeBase} bg-brand text-white` }}
                >
                  <ShoppingCartOutlinedIcon fontSize="small" />
                </Badge>
              </IconButton>

              {/* Account menu */}
              <IconButton
                onClick={(e) => setMenuAnchor(e.currentTarget)}
                aria-label="account"
                className={iconBtn}
              >
                <PersonOutlineIcon fontSize="small" />
              </IconButton>

              <IconButton
                onClick={() => setDrawerOpen(true)}
                aria-label="open menu"
                className={`${iconBtn} lg:hidden`}
              >
                <MenuIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* ===== Account dropdown ===== */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={closeMenu}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        slotProps={{ paper: { className: "bg-page mt-2 min-w-[200px] rounded-xl px-2 py-2" } }}
      >
        <MenuItem component={Link} to="/profile" onClick={closeMenu}>
          <ListItemIcon>
            <AccountCircleOutlinedIcon fontSize="small" />
          </ListItemIcon>
          {t("navbar.profile", "Profile")}
        </MenuItem>

        <MenuItem
          onClick={() => {
            toggleMode();
            closeMenu();
          }}
        >
          <ListItemIcon>
            {mode === "light" ? (
              <DarkModeIcon fontSize="small" />
            ) : (
              <LightModeIcon fontSize="small" />
            )}
          </ListItemIcon>
          {mode === "light"
            ? t("navbar.darkMode", "Dark mode")
            : t("navbar.lightMode", "Light mode")}
        </MenuItem>

        <MenuItem
          onClick={() => {
            toggleLanguage();
            closeMenu();
          }}
        >
          <ListItemIcon>
            <LanguageIcon fontSize="small" />
          </ListItemIcon>
          {language === "en" ? "العربية" : "English"}
        </MenuItem>

        <Divider />

        {token ? (
          <MenuItem
            onClick={() => {
              closeMenu();
              handleLogout();
            }}
          >
            <ListItemIcon>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            {t("navbar.logout", "Logout")}
          </MenuItem>
        ) : (
          <MenuItem component={Link} to="/login" onClick={closeMenu}>
            <ListItemIcon>
              <LoginIcon fontSize="small" />
            </ListItemIcon>
            {t("navbar.signIn", "Sign in")}
          </MenuItem>
        )}
      </Menu>

      {/* ===== Mobile / Tablet Drawer ===== */}
      <Drawer
        anchor={language === "ar" ? "right" : "left"}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: { className: "w-72 max-w-[85vw] bg-page text-ink" },
        }}
      >
        <Box className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="text-lg font-extrabold text-brand">
            {t("navbar.brand", "TealMarket")}
          </span>
          <IconButton onClick={() => setDrawerOpen(false)} aria-label="close menu">
            <CloseIcon />
          </IconButton>
        </Box>

        <Box className="flex flex-col gap-1 p-4">
          {renderSearchBox("mb-3 flex md:hidden")}

          {NAV_LINKS.map((link) => (
            <Link
              key={link.key}
              to={link.to}
              onClick={() => setDrawerOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-section ${
                isActive(link.to) ? "bg-section text-brand" : "text-ink"
              }`}
            >
              {t(`navbar.${link.key}`, link.label)}
            </Link>
          ))}
        </Box>
      </Drawer>
    </>
  );
}