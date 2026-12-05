import {
  Avatar,
  Badge,
  Box,
  Button,
  IconButton,
  InputBase,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import PersonIcon from "@mui/icons-material/Person";
import { useAuthStore } from "./../Store/useAuthStore";
import { useThemeStore } from "../Store/themeStore";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useLanguageStore } from "../Store/useLanguageStore";
import { Link } from 'react-router';

export default function Navbar() {
  const token = useAuthStore((state) => state.token);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);
  
   const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  const language = useLanguageStore((state) => state.lang);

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
            TealMarket
          </a>

          <Box className="hidden items-center gap-2 md:flex">
            <Button
              href="/"
              disableElevation
              className="rounded-lg bg-section px-4 py-2 text-sm font-semibold normal-case text-ink"
            >
              Home
            </Button>
            <Button
              href="/products"
              className="rounded-lg px-4 py-2 text-sm font-medium normal-case text-muted hover:bg-section"
            >
              Products
            </Button>
          </Box>
        </Box>

        <Box className="hidden w-full max-w-md items-center gap-3 rounded-xl bg-field px-4 py-2 shadow-sm md:flex">
          <SearchIcon className="text-muted" fontSize="small" />
          <InputBase
            placeholder="Search products, categories..."
            className="w-full text-sm text-ink"
          />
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
              Logout
            </Button>
          ) : (
            <Button
              href="/login"
              className="text-sm font-semibold normal-case text-brand"
            >
              Sign In
            </Button>
          )}

          <Avatar className="h-9 w-9 bg-brand text-white" component={Link} to="/profile">
            <PersonIcon fontSize="small" />
          </Avatar>

          <IconButton onClick={toggleMode} className="text-ink">
            {mode === "light" ?   <DarkModeIcon />:<LightModeIcon />}
          </IconButton>

          <IconButton onClick={toggleLanguage} className="text-ink">
            {language === "en" ?  'العربيه' : "English"}
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}