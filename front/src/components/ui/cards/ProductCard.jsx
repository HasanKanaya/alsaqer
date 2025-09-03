import {
  Card,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
  Stack,
  Snackbar,
  Alert,
} from "@mui/material";
import { ShoppingCart } from "@mui/icons-material";
import { useCart } from "../../../contexts/CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setOpenSnackbar(true);
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  // حساب السعر بعد الخصم
  const discountedPrice =
    product.discount > 0
      ? Math.round(product.price * (1 - product.discount / 100))
      : product.price;

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
        },
        position: "relative",
        borderRadius: "12px",
        overflow: "hidden",
        direction: "rtl",
        textAlign: "right",
      }}
    >
      {/* شريط الخصم */}
      {product.discount > 0 && (
        <Chip
          label={`${product.discount}% خصم`}
          color="error"
          size="small"
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            zIndex: 1,
            fontWeight: "bold",
          }}
        />
      )}

      {/* صورة المنتج */}
      <Box
        sx={{
          height: 200,
          width: "100%",
          overflow: "hidden",
          backgroundColor: "#f9f9f9",
        }}
      >
        <img
          src={`http://localhost:5000${product.image_url}`}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            padding: "16px",
          }}
        />
      </Box>

      {/* محتوى البطاقة */}
      <Box
        sx={{
          p: 2,
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          height: "calc(100% - 200px)",
          minHeight: "180px",
        }}
      >
        {/* اسم المنتج */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            mb: 1,
            minHeight: "64px",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {product.name}
        </Typography>

        {/* السعر والخصم */}
        <Box sx={{ mt: "auto" }}>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ mb: 1, justifyContent: "flex-end" }}
          >
            {product.discount > 0 ? (
              <>
                <Typography
                  variant="body1"
                  sx={{ color: "error.main", fontWeight: "bold" }}
                >
                  {discountedPrice.toLocaleString()} ل.س
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    textDecoration: "line-through",
                    color: "text.disabled",
                  }}
                >
                  {product.price.toLocaleString()} ل.س
                </Typography>
              </>
            ) : (
              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                {product.price.toLocaleString()} ل.س
              </Typography>
            )}
          </Stack>

          {/* زر الإضافة للسلة */}
          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Button
              variant="contained"
              startIcon={<ShoppingCart />}
              fullWidth
              sx={{
                px: 4,
                py: 1,
                borderColor: "primary.main",
                bgcolor: "primary.main",
                "&:hover": { bgcolor: "primary.dark" },
              }}
              onClick={handleAddToCart}
            >
              أضف للسلة
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Snackbar للإشعار */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "left" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{ width: "100%" }}
        >
          تمت إضافة المنتج إلى السلة!
        </Alert>
      </Snackbar>
    </Card>
  );
}
