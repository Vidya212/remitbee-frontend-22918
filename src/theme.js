import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // RemitBee blue
    },
    secondary: {
      main: "#111827",
    },
  },
  typography: {
    fontFamily: [
      "Inter",
      "Roboto",
      "Arial",
      "sans-serif"
    ].join(","),
  },
  shape: {
    borderRadius: 8
  }
});

export default theme;
