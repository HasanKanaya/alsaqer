import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import CategoryCard from "../../components/ui/cards/CategoryCard";
import { images } from "../../assets/imageIndex";
import { useNavigate } from "react-router-dom";
import RatingSp from "../Rating/RatingSP";

// بيانات الفئات الوهمية
const categories = [
  {
    id: 1,
    title: "ألعاب تعليمية",
    image: images.edu,
  },
  {
    id: 2,
    title: "ألعاب خارجية",
    image: images.doll,
  },
  {
    id: 3,
    title: "دمى وعرائس",
    image: images.puzzle,
  },
  {
    id: 4,
    title: "جميع المنتجات",
    image: images.out,
  },
];

import { useState, useEffect } from "react";

export default function Home() {
  const theme = useTheme();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");
      const result = await response.json();

      if (result.success) {
        setProducts(result.products);
      } else {
        console.error("Failed to fetch products");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };
  const navigate = useNavigate();

  const handleCategoryClick = (categoryId) => {
    navigate(`/hello-from-vite/category/${categoryId}`);
  };

  const topDiscountProducts = products
    .filter((product) => product.discount > 0)
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 7);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: theme.palette.background.default,
      }}
    >
      <Box sx={{ px: { xs: 2, sm: 3 }, py: 6 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            mb: 4,
            textAlign: "center",
            color: "primary.main",
          }}
        >
          🎯 أفضل العروض
        </Typography>

        <Typography
          variant="h6"
          sx={{
            mb: 5,
            textAlign: "center",
            color: "text.secondary",
            maxWidth: "600px",
            mx: "auto",
          }}
        >
          استفد من أعلى التخفيضات على منتجاتنا المميزة
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {topDiscountProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: 6,
                    cursor: "pointer",
                  },
                  position: "relative",
                  direction: "rtl",
                }}
                onClick={() => handleProductClick(product.id)}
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

                <CardMedia
                  component="img"
                  height="200"
                  image={`http://localhost:5000${product.image_url}`}
                  alt={product.name}
                  sx={{
                    objectFit: "cover",
                    p: 1,
                  }}
                />

                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      mb: 1,
                      height: "60px",
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {product.name}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    {product.category}
                  </Typography>

                  {/* السعر بعد الخصم */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <Typography
                      variant="h6"
                      color="primary"
                      sx={{ fontWeight: "bold" }}
                    >
                      {Math.round(
                        product.price * (1 - product.discount / 100)
                      ).toLocaleString()}{" "}
                      ل.س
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
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {topDiscountProducts.length === 0 && (
          <Typography
            variant="h6"
            sx={{
              textAlign: "center",
              color: "text.secondary",
              py: 8,
            }}
          >
            لا توجد عروض حالياً
          </Typography>
        )}
      </Box>

      {/* 2. قسم الفئات */}
      {/* قسم الفئات */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center", // يجعل المحتوى في المنتصف أفقيًا
          width: "100%",
          px: { xs: 2, sm: 3 }, // هامش جانبي على الشاشات الصغيرة
          mb: 6,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            mb: 3,
            textAlign: "center",
          }}
        >
          اكتشف الفئات
        </Typography>

        {/* تغليف البطاقات في Grid */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            maxWidth: "1200px", // تحديد عرض أقصى للبطاقات
            margin: "0 auto", // توسيط أفقي
          }}
        >
          <Grid container spacing={4}>
            {categories.map((category) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={category.id}
                sx={{ display: "flex", justifyContent: "center" }} // توسيط كل بطاقة
              >
                <CategoryCard
                  onClick={() => handleCategoryClick(category.id)}
                  {...category}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* قسم الأراء 3 */}

      <RatingSp />
    </Box>
  );
}
