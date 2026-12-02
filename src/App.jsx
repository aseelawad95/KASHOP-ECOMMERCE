import { RouterProvider } from 'react-router';
import router from './router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import { ThemeProvider } from '@mui/material/styles';
import { getTheme } from './theme';
import { useThemeStore } from './Store/themeStore';
import { useLanguageStore } from './Store/useLanguageStore';
import { CssBaseline } from '@mui/material';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const queryClient = new QueryClient();

export default function App() {
  const { i18n } = useTranslation();
  const mode = useThemeStore((state) => state.mode);
  const lang = useLanguageStore((state) => state.lang);
  const direction = lang === "ar" ? "rtl" : "ltr";
  const theme = getTheme(mode, direction);

  useEffect(() => {
    i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang, i18n, direction]);

  return (
    <ThemeProvider theme={theme}>
      <QueryClientProvider client={queryClient}>
        <CssBaseline />
        <ToastContainer />
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>
  );
}