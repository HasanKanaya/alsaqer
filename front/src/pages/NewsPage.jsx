import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
  Button,
} from "@mui/material";
import {
  Newspaper,
  CalendarToday,
  Category,
  FilterList,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

function TabPanel({ children, value, index, ...other }) {
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

export default function NewsPage() {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tabValue, setTabValue] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("جميع الفئات");

  useEffect(() => {
    fetchNews();
  }, []);

  useEffect(() => {
    filterArticles();
  }, [articles, selectedCategory, tabValue]);

  const fetchNews = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/admin/news");
      const result = await response.json();

      if (result.success) {
        // عرض فقط المقالات المنشورة
        const publishedArticles = result.articles.filter(
          (article) => article.is_published
        );
        setArticles(publishedArticles);
      } else {
        setError("فشل في تحميل الأخبار");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const filterArticles = () => {
    let filtered = articles;

    // تصفية حسب الفئة
    if (selectedCategory !== "جميع الفئات") {
      filtered = filtered.filter(
        (article) => article.category === selectedCategory
      );
    }

    // تصفية حسب التبويب
    if (tabValue === 1) {
      // الأحدث
      filtered = [...filtered].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );
    } else if (tabValue === 2) {
      // الأقدم
      filtered = [...filtered].sort(
        (a, b) => new Date(a.created_at) - new Date(b.created_at)
      );
    }

    setFilteredArticles(filtered);
  };

  const getUniqueCategories = () => {
    const categories = articles
      .map((article) => article.category)
      .filter(Boolean);
    return ["جميع الفئات", ...new Set(categories)];
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "50vh",
        }}
      >
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>جاري تحميل الأخبار...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button variant="contained" onClick={fetchNews}>
          إعادة المحاولة
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4, direction: "rtl" }}>
      {/* العنوان الرئيسي */}
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Newspaper sx={{ fontSize: 60, color: "primary.main", mb: 2 }} />
        <Typography
          variant="h2"
          sx={{ fontWeight: "bold", color: "primary.main", mb: 2 }}
        >
          النشرة الإخبارية
        </Typography>
        <Typography variant="h6" color="text.secondary">
          آخر الأخبار والعروض الخاصة بمتجر ألعاب الأطفال
        </Typography>
      </Box>

      {/* التبويبات */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="جميع الأخبار" />
          <Tab label="الأحدث" />
          <Tab label="الأقدم" />
        </Tabs>
      </Box>

      {/* الفئات */}
      <Box
        sx={{
          mb: 4,
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <FilterList sx={{ mr: 1 }} />
        <Typography variant="body1" sx={{ mr: 2 }}>
          التصفية حسب:
        </Typography>
        {getUniqueCategories().map((category) => (
          <Chip
            key={category}
            label={category}
            clickable
            color={selectedCategory === category ? "primary" : "default"}
            variant={selectedCategory === category ? "filled" : "outlined"}
            onClick={() => handleCategoryChange(category)}
            sx={{ mb: 1 }}
          />
        ))}
      </Box>

      {/* عدد النتائج */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        عرض {filteredArticles.length} من أصل {articles.length} خبر
      </Typography>

      {/* شبكة الأخبار */}
      <Grid container spacing={4}>
        {filteredArticles.map((article) => (
          <Grid item xs={12} md={6} lg={4} key={article.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                {/* الفئة وحالة النشر */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    mb: 2,
                    direction: "ltr",
                  }}
                >
                  {article.category && (
                    <Chip
                      icon={<Category />}
                      label={article.category}
                      color="primary"
                      size="small"
                      sx={{
                        direction: "ltr", // أضف هذا
                      }}
                    />
                  )}
                  <Chip
                    icon={
                      article.is_published ? <Visibility /> : <VisibilityOff />
                    }
                    label={article.is_published ? "منشور" : "مسودة"}
                    color={article.is_published ? "success" : "default"}
                    size="small"
                  />
                </Box>

                {/* عنوان الخبر */}
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    minHeight: "80px",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    lineHeight: 1.3,
                  }}
                >
                  {article.title}
                </Typography>

                {/* محتوى الخبر */}
                <Typography
                  variant="body1"
                  sx={{
                    mb: 3,
                    display: "-webkit-box",
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    color: "text.secondary",
                    lineHeight: 1.6,
                    minHeight: "96px",
                  }}
                >
                  {article.content}
                </Typography>

                {/* تاريخ النشر */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    mt: "auto",
                    pt: 2,
                    borderTop: 1,
                    borderColor: "divider",
                  }}
                >
                  <CalendarToday
                    sx={{ fontSize: 18, color: "text.secondary", mr: 1 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    {new Date(article.created_at).toLocaleDateString("ar-SY", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredArticles.length === 0 && !loading && (
        <Box sx={{ textAlign: "center", py: 8 }}>
          <Newspaper
            sx={{ fontSize: 80, color: "text.secondary", mb: 2, opacity: 0.5 }}
          />
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            لا توجد أخبار{" "}
            {selectedCategory !== "جميع الفئات"
              ? `في فئة "${selectedCategory}"`
              : "حالياً"}
          </Typography>
          {selectedCategory !== "جميع الفئات" && (
            <Button
              variant="outlined"
              onClick={() => setSelectedCategory("جميع الفئات")}
            >
              عرض جميع الأخبار
            </Button>
          )}
        </Box>
      )}
    </Container>
  );
}
