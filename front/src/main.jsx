import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { arSA } from "@mui/material/locale"; // للدعم العربي
import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";

// 1. إعداد الثيم المخصص
const theme = createTheme(
  {
    direction: "rtl", // للدعم العربي
    palette: {
      primary: { main: "#4FC0E8" }, // أزرق فاتح
      secondary: { main: "#F7CA18" }, // أصفر
    },
    typography: {
      fontFamily: '"Tajawal", "Open Sans", sans-serif',
    },
  },
  arSA
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* يعيد ضبط الأنماط الأساسية */}
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
