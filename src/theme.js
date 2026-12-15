import { createTheme } from "@mui/material/styles";



const lightPalette = {
  mode: "light",
  // primary: {
  //   main: "#006b5f",
  //   contrastText: "#ffffff",
  // },
  // secondary: {
  //   main: "#a66a00",
  //   contrastText: "#ffffff",
  // },
  // background: {
  //   default: "#faf9ff",
  //   paper: "#ffffff",
  // },
  // text: {
  //   primary: "#0f172a",
  //   secondary: "#475569",
  // },
  // divider: "#e2e8f0",
};

const darkPalette = {
  mode: "dark",
  // primary: {
  //   main: "#2dd4bf",
  //   contrastText: "#00201c",
  // },
  // secondary: {
  //   main: "#f5b84a",
  //   contrastText: "#2a1a00",
  // },
  // background: {
  //   default: "#0b1220",
  //   paper: "#131c2e",
  // },
  // text: {
  //   primary: "#f1f5f9",
  //   secondary: "#94a3b8",
  // },
  divider: "#243049",
};

export const getTheme = (mode,direction) => {
  return createTheme({
    direction: direction,
    palette: mode === "light" ? lightPalette : darkPalette,
    typography: {
      fontFamily: direction == "rtl" ? "Cairo, Roboto, sans-serif" : "Roboto, Cairo, sans-serif",
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            transition: "background-color 0.3s ease, color 0.3s ease",
          },
        },
      },
    },
  });
};