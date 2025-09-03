import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#4FC0E8", // أزرق فاتح
    },
    secondary: {
      main: "#F7CA18", // أصفر
    },
  },
  typography: {
    fontFamily: '"Poppins", "Open Sans", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          transition: "all 0.3s ease",
        },
      },
    },
  },
});

export default theme;
