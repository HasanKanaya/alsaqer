import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
  Fab,
  Snackbar,
  Alert,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import { Add, Edit, Delete, ShoppingBag, Logout } from "@mui/icons-material";
import { CloudUpload, Delete as DeleteIcon } from "@mui/icons-material";

import { useAuth } from "../../../contexts/AuthContext";

export default function SallerDashboard() {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const fileInputRef = useRef(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // التحقق من نوع الملف
    if (!file.type.startsWith("image/")) {
      setSnackbar({
        open: true,
        message: "يجب اختيار ملف صورة فقط",
        severity: "error",
      });
      return;
    }

    // التحقق من حجم الملف
    if (file.size > 5 * 1024 * 1024) {
      setSnackbar({
        open: true,
        message: "حجم الصورة يجب أن يكون أقل من 5MB",
        severity: "error",
      });
      return;
    }

    setImageFile(file);

    // إنشاء معاينة للصورة
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image_url: "",
    discount: "0",
    category: "",
    stock: "",
    description: "",
  });

  // تعديل handleOpenDialog لتحميل معاينة الصورة

  // جلب منتجات البائع من الخادم
  useEffect(() => {
    if (user?.user_type === "seller") {
      fetchProducts();
    }
  }, [user]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:5000/api/products/seller/${user.id}`
      );
      const result = await response.json();

      if (result.success) {
        setProducts(result.products);
      } else {
        setSnackbar({
          open: true,
          message: "فشل في تحميل المنتجات",
          severity: "error",
        });
      }
    } catch (error) {
      setSnackbar({
        open: true,
        message: "خطأ في الاتصال بالخادم",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setNewProduct({
        name: product.name,
        price: product.price.toString(),
        discount: product.discount.toString(),
        category: product.category,
        stock: product.stock.toString(),
        description: product.description || "",
      });
      // تحميل معاينة الصورة إذا كانت موجودة
      if (product.image_url) {
        setImagePreview(`http://localhost:5000${product.image_url}`);
      }
    } else {
      setEditingProduct(null);
      setNewProduct({
        name: "",
        price: "",
        discount: "0",
        category: "",
        stock: "",
        description: "",
      });
      setImagePreview("");
    }
    setImageFile(null);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingProduct(null);
  };

  const handleAddProduct = async () => {
    const formData = new FormData();

    // إضافة البيانات إلى FormData
    formData.append("seller_id", user.id);
    formData.append("name", newProduct.name);
    formData.append("price", newProduct.price);
    formData.append("discount", newProduct.discount);
    formData.append("category", newProduct.category);
    formData.append("stock", newProduct.stock);
    formData.append("description", newProduct.description);

    // إضافة الصورة إذا كانت موجودة
    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      const url = editingProduct
        ? `http://localhost:5000/api/products/${editingProduct.id}`
        : "http://localhost:5000/api/products/add";

      const method = editingProduct ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        body: formData, // إرسال FormData بدلاً من JSON
        // لا تضيف headers لـ Content-Type، سيتم تعيينها تلقائياً
      });

      const result = await response.json();

      if (result.success) {
        setSnackbar({
          open: true,
          message: editingProduct
            ? "تم تعديل المنتج بنجاح"
            : "تم إضافة المنتج بنجاح",
          severity: "success",
        });

        // إعادة تعيين حالة الصورة
        setImageFile(null);
        setImagePreview("");
        setOpenDialog(false);
        fetchProducts();
      } else {
        setSnackbar({
          open: true,
          message: result.message || "فشل في حفظ المنتج",
          severity: "error",
        });
      }
    } catch (error) {
      setSnackbar({
        open: true,
        message: "خطأ في الاتصال بالخادم",
        severity: "error",
      });
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا المنتج؟")) return;

    try {
      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (result.success) {
        setSnackbar({
          open: true,
          message: "تم حذف المنتج بنجاح",
          severity: "success",
        });
        fetchProducts(); // إعادة تحميل المنتجات
      } else {
        setSnackbar({
          open: true,
          message: result.message || "فشل في حذف المنتج",
          severity: "error",
        });
      }
    } catch (error) {
      setSnackbar({
        open: true,
        message: "خطأ في الاتصال بالخادم",
        severity: "error",
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (loading) {
    return (
      <Container
        maxWidth="xl"
        sx={{
          py: 4,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "50vh",
        }}
      >
        <CircularProgress />
      </Container>
    );
  }

  return (
    <>
      <Container maxWidth="xl" sx={{ py: 4, direction: "rtl" }}>
        {/* إحصائيات سريعة */}
        <Typography variant="h4" component="h1" gutterBottom>
          الاحصائيات
        </Typography>
        <Box sx={{ mb: 4, display: "flex", gap: 2, flexWrap: "wrap" }}>
          <Card sx={{ minWidth: 200, bgcolor: "primary.main", color: "white" }}>
            <CardContent>
              <Typography variant="h4">{products.length}</Typography>
              <Typography>المنتجات</Typography>
            </CardContent>
          </Card>
          <Card
            sx={{ minWidth: 200, bgcolor: "secondary.main", color: "white" }}
          >
            <CardContent>
              <Typography variant="h4">
                {products.reduce((total, p) => total + parseInt(p.stock), 0)}
              </Typography>
              <Typography>الكمية الكلية</Typography>
            </CardContent>
          </Card>
        </Box>

        {/* عنوان القسم */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h4" component="h1" gutterBottom>
            منتجاتي
          </Typography>
        </Box>

        {/* شبكة المنتجات */}
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 6,
                  },
                }}
              >
                {product.image_url && (
                  <Box
                    sx={{
                      position: "relative",
                      height: 200,
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={`http://localhost:5000${product.image_url}`}
                      alt={product.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" gutterBottom>
                    {product.name}
                  </Typography>

                  <Box sx={{ mb: 1 }}>
                    {product.discount > 0 ? (
                      <>
                        <Typography
                          variant="body1"
                          color="error.main"
                          fontWeight="bold"
                        >
                          {Math.round(
                            product.price * (1 - product.discount / 100)
                          ).toLocaleString()}{" "}
                          ل.س
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ textDecoration: "line-through" }}
                        >
                          {product.price.toLocaleString()} ل.س
                        </Typography>
                        <Chip
                          label={`خصم ${product.discount}% `}
                          color="error"
                          size="small"
                          sx={{ ml: 1, mt: 1 }}
                        />
                      </>
                    ) : (
                      <Typography variant="body1" fontWeight="bold">
                        {product.price.toLocaleString()} ل.س
                      </Typography>
                    )}
                  </Box>

                  <Chip
                    label={`المخزون: ${product.stock}`}
                    color={product.stock > 10 ? "success" : "warning"}
                    size="small"
                  />

                  {product.description && (
                    <Typography
                      variant="body2"
                      sx={{ mt: 1, color: "text.secondary" }}
                    >
                      {product.description.length > 50
                        ? `${product.description.substring(0, 50)}...`
                        : product.description}
                    </Typography>
                  )}
                </CardContent>
                <Box sx={{ p: 2, display: "flex", gap: 1 }}>
                  <IconButton
                    color="primary"
                    onClick={() => handleOpenDialog(product)}
                    sx={{ flex: 1 }}
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    color="error"
                    onClick={() => handleDeleteProduct(product.id)}
                    sx={{ flex: 1 }}
                  >
                    <Delete />
                  </IconButton>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* زر الإضافة العائم */}
        <Fab
          color="primary"
          aria-label="add"
          sx={{
            position: "fixed",
            bottom: 50,
            right: 50,
            width: 60,
            height: 60,
          }}
          onClick={() => handleOpenDialog()}
        >
          <Add sx={{ fontSize: 30 }} />
        </Fab>

        {/* نافذة إضافة/تعديل المنتج */}
        <Dialog
          open={openDialog}
          onClose={handleCloseDialog}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            {editingProduct ? "تعديل المنتج" : "إضافة منتج جديد"}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ mb: 2 }}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                ref={fileInputRef}
                style={{ display: "none" }}
                id="image-upload"
              />
              <label htmlFor="image-upload">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<CloudUpload />}
                  fullWidth
                  sx={{ mb: 2 }}
                >
                  {imagePreview ? "تغيير الصورة" : "رفع صورة المنتج"}
                </Button>
              </label>

              {imagePreview && (
                <Box sx={{ mt: 2, position: "relative" }}>
                  <img
                    src={imagePreview}
                    alt="معاينة الصورة"
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "contain",
                      borderRadius: "8px",
                    }}
                  />
                  <IconButton
                    onClick={handleRemoveImage}
                    sx={{
                      position: "absolute",
                      top: 8,
                      right: 8,
                      backgroundColor: "rgba(255,255,255,0.8)",
                    }}
                  >
                    <DeleteIcon color="error" />
                  </IconButton>
                </Box>
              )}

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ mt: 1, display: "block" }}
              >
                الصيغ المدعومة: JPG, PNG, GIF - الحد الأقصى: 5MB
              </Typography>
            </Box>
            <Box component="form" sx={{ mt: 2 }}>
              <TextField
                fullWidth
                select
                label="الفئة"
                name="category"
                value={newProduct.category || ""}
                onChange={handleInputChange}
                margin="normal"
                required
              >
                <MenuItem value="تعليمية">تعليمية</MenuItem>
                <MenuItem value="خارجية">في الخارج</MenuItem>
                <MenuItem value="دمى">دمى</MenuItem>
              </TextField>
              <TextField
                fullWidth
                label="اسم المنتج"
                name="name"
                value={newProduct.name}
                onChange={handleInputChange}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="السعر (ل.س)"
                name="price"
                type="number"
                value={newProduct.price}
                onChange={handleInputChange}
                margin="normal"
                required
                inputProps={{ step: "0.01", min: "0" }}
              />
              <TextField
                fullWidth
                label="نسبة الخصم %"
                name="discount"
                type="number"
                value={newProduct.discount}
                onChange={handleInputChange}
                margin="normal"
                inputProps={{ min: "0", max: "100" }}
              />
              <TextField
                fullWidth
                label="الكمية في المخزون"
                name="stock"
                type="number"
                value={newProduct.stock}
                onChange={handleInputChange}
                margin="normal"
                required
                inputProps={{ min: "0" }}
              />
              <TextField
                fullWidth
                label="وصف المنتج"
                name="description"
                multiline
                rows={3}
                value={newProduct.description}
                onChange={handleInputChange}
                margin="normal"
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>إلغاء</Button>
            <Button
              onClick={handleAddProduct}
              variant="contained"
              disabled={
                !newProduct.name ||
                !newProduct.price ||
                !newProduct.category ||
                !newProduct.stock
              }
            >
              {editingProduct ? "تعديل" : "إضافة"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* رسائل التنبيه */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: "top", horizontal: "left" }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </>
  );
}
