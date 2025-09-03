import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Switch,
  FormControlLabel,
  MenuItem,
  Alert,
  Grid,
  IconButton,
  Card,
  CardContent,
  CardActions,
  Chip,
} from "@mui/material";
import {
  Add,
  Edit,
  Delete,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

export default function NewsManagement() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentArticle, setCurrentArticle] = useState(null);

  const categories = [
    "أخبار المتجر",
    "عروض خاصة",
    "نصائح تعليمية",
    "ألعاب جديدة",
    "فعاليات",
  ];

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/admin/news");
      const result = await response.json();

      if (result.success) {
        setArticles(result.articles);
      } else {
        setError("فشل في تحميل المقالات");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (article = null) => {
    setCurrentArticle(article);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setCurrentArticle(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const data = {
      title: formData.get("title"),
      content: formData.get("content"),
      category: formData.get("category"),
      is_published: formData.get("is_published") === "on",
    };

    try {
      const url = currentArticle
        ? `http://localhost:5000/api/admin/news/${currentArticle.id}`
        : "http://localhost:5000/api/admin/news";

      const method = currentArticle ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        fetchArticles();
        handleCloseDialog();
      } else {
        setError(result.message || "فشل في الحفظ");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    }
  };

  const handleTogglePublish = async (articleId, currentStatus) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/news/${articleId}/publish`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ is_published: !currentStatus }),
        }
      );

      const result = await response.json();

      if (result.success) {
        fetchArticles();
      } else {
        setError("فشل في تحديث الحالة");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    }
  };

  const handleDelete = async (articleId) => {
    if (!window.confirm("هل أنت متأكد من حذف المقال؟")) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/news/${articleId}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (result.success) {
        fetchArticles();
      } else {
        setError("فشل في الحذف");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <Typography>جاري تحميل المقالات...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          إدارة النشرة الإخبارية
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
        >
          مقال جديد
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {articles.map((article) => (
          <Grid item xs={12} md={6} key={article.id}>
            <Card sx={{ p: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                  mb: 2,
                }}
              >
                <Chip label={article.category} color="primary" size="small" />
                <Chip
                  label={article.is_published ? "منشور" : "مسودة"}
                  color={article.is_published ? "success" : "default"}
                  size="small"
                />
              </Box>

              <Typography
                variant="h6"
                sx={{ mb: 2, fontWeight: "bold", color: "primary.main" }}
              >
                {article.title}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  mb: 2,
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {article.content}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  {new Date(article.created_at).toLocaleDateString("ar-SY")}
                </Typography>

                <Box>
                  <IconButton
                    size="small"
                    onClick={() =>
                      handleTogglePublish(article.id, article.is_published)
                    }
                    title={article.is_published ? "إخفاء" : "نشر"}
                  >
                    {article.is_published ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => handleOpenDialog(article)}
                    title="تعديل"
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleDelete(article.id)}
                    title="حذف"
                  >
                    <Delete />
                  </IconButton>
                </Box>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Dialog للإضافة/التعديل */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {currentArticle ? "تعديل المقال" : "مقال جديد"}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              name="title"
              label="عنوان المقال"
              defaultValue={currentArticle?.title}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              name="category"
              label="الفئة"
              defaultValue={currentArticle?.category}
              select
              fullWidth
              margin="normal"
              required
            >
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              name="content"
              label="محتوى المقال"
              defaultValue={currentArticle?.content}
              multiline
              rows={4}
              fullWidth
              margin="normal"
              required
            />

            <FormControlLabel
              control={
                <Switch
                  name="is_published"
                  defaultChecked={currentArticle?.is_published || false}
                />
              }
              label="نشر مباشرة"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>إلغاء</Button>
            <Button type="submit" variant="contained">
              {currentArticle ? "تعديل" : "إنشاء"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
