import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Typography,
  Grid,
  IconButton,
  CircularProgress,
  Alert,
  Chip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RefreshIcon from "@mui/icons-material/Refresh";

import ProductCard from "../../components/ui/cards/ProductCard";

export default function CategoryPage() {
  const [categoryName, setCategoryName] = useState("");
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");

  // جلب المنتجات من الخادم
  useEffect(() => {
    fetchProducts();
  }, [categoryId]);

  const fetchProducts = async () => {
    setLoading(true);
    setError("");
    try {
      let url = "http://localhost:5000/api/products";

      if (categoryId && categoryId !== "all") {
        // احصل على اسم الفئة من الـ ID
        const categoryMap = {
          1: "تعليمية",
          2: "خارجية",
          3: "دمى",
        };

        const categoryNameFromId = categoryMap[categoryId];
        if (categoryNameFromId) {
          url += `?category=${encodeURIComponent(categoryNameFromId)}`;
          setCategoryName(categoryNameFromId);
        }
      } else if (categoryId === "all") {
        setCategoryName("جميع المنتجات");
      }

      const response = await fetch(url);
      const result = await response.json();

      if (result.success) {
        setProducts(result.products);
      } else {
        setError("فشل في تحميل المنتجات");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  // تصفية وترتيب المنتجات
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortOption) {
      case "name_asc":
        return a.name.localeCompare(b.name);
      case "name_desc":
        return b.name.localeCompare(a.name);
      case "price_asc":
        return a.price - b.price;
      case "price_desc":
        return b.price - a.price;
      case "discount_asc":
        return (a.discount || 0) - (b.discount || 0);
      case "discount_desc":
        return (b.discount || 0) - (a.discount || 0);
      case "newest":
        return new Date(b.created_at) - new Date(a.created_at);
      case "oldest":
        return new Date(a.created_at) - new Date(b.created_at);
      default:
        return 0;
    }
  });

  // الحصول على اسم الفئة بالعربية
  const getCategoryName = () => {
    if (categoryName) return categoryName;

    switch (categoryId) {
      case "1":
        return "الألعاب التعليمية";
      case "2":
        return "الألعاب الخارجية";
      case "3":
        return "الدمى والألعاب";
      case "4":
        return "جميع الفئات";
      default:
        return "المنتجات";
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          p: 3,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "50vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, direction: "rtl" }}>
      {/* العنوان وأزرار التحكم */}
      <Box
        sx={{
          mb: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
            منتجات {getCategoryName()}
          </Typography>
          <Chip
            label={`${filteredProducts.length} منتج`}
            color="primary"
            variant="outlined"
          />
        </Box>

        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/hello-from-vite/")}
          >
            العودة
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* شريط البحث والترتيب */}
      <Box sx={{ mb: 3, display: "flex", gap: 2, flexWrap: "wrap" }}>
        <TextField
          fullWidth
          variant="outlined"
          size="small"
          placeholder="ابحث عن منتج أو وصف..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ minWidth: 250, flex: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

        <FormControl variant="outlined" size="small" sx={{ minWidth: 200 }}>
          <InputLabel>ترتيب حسب</InputLabel>
          <Select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            label="ترتيب حسب"
          >
            <MenuItem value="default">الافتراضي</MenuItem>
            <MenuItem value="newest">الأحدث</MenuItem>
            <MenuItem value="oldest">الأقدم</MenuItem>
            <MenuItem value="name_asc">الاسم (أ-ي)</MenuItem>
            <MenuItem value="name_desc">الاسم (ي-أ)</MenuItem>
            <MenuItem value="price_asc">السعر (منخفض-عالي)</MenuItem>
            <MenuItem value="price_desc">السعر (عالي-منخفض)</MenuItem>
            <MenuItem value="discount_asc">الخصم (منخفض-عالي)</MenuItem>
            <MenuItem value="discount_desc">الخصم (عالي-منخفض)</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* نتائج البحث */}
      {searchTerm && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          عرض {sortedProducts.length} من أصل {products.length} منتج لبحثك "
          {searchTerm}"
        </Typography>
      )}

      {/* شبكة المنتجات */}
      <Grid container spacing={3}>
        {sortedProducts.length > 0 ? (
          sortedProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))
        ) : (
          <Box
            sx={{
              width: "100%",
              textAlign: "center",
              p: 4,
              color: "text.secondary",
            }}
          >
            <SearchOffIcon sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h6">
              {searchTerm
                ? "لم يتم العثور على منتجات تطابق بحثك"
                : "لا توجد منتجات في هذه الفئة"}
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              {searchTerm
                ? "حاول استخدام كلمات بحث مختلفة"
                : "قم بإضافة منتجات جديدة"}
            </Typography>
            <Button
              variant="outlined"
              sx={{ mt: 3 }}
              onClick={() => {
                setSearchTerm("");
                setSortOption("default");
              }}
            >
              {searchTerm ? "عرض جميع المنتجات" : "تحديث الصفحة"}
            </Button>
          </Box>
        )}
      </Grid>
    </Box>
  );
}
