import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Divider,
  Link,
  Avatar,
  Grid,
  InputAdornment,
  MenuItem,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  PersonAdd,
  Email,
  Lock,
  AccountCircle,
  Phone,
  LocationOn,
  Numbers,
  Category,
} from "@mui/icons-material";

import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const formData = new FormData(event.currentTarget);

    // التحقق من تطابق كلمة المرور
    const password = formData.get("password");
    const confirmPassword = formData.get("confirm_password"); // تحتاج لإضافة name="confirm_password" لحقل التأكيد

    if (password !== confirmPassword) {
      setError("❌ كلمة المرور غير متطابقة");
      setLoading(false);
      return;
    }

    const userData = {
      full_name: formData.get("full_name"),
      age: parseInt(formData.get("age")),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      user_type: formData.get("user_type"),
      password: formData.get("password"),
    };

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const result = await response.json();
      console.log("📨 استجابة الخادم:", result);

      if (result.success) {
        setSuccess("✅ " + result.message);

        // تسجيل الدخول تلقائياً بعد التسجيل الناجح
        try {
          const loginResponse = await fetch(
            "http://localhost:5000/api/auth/login",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email: userData.email,
                password: userData.password,
              }),
            }
          );

          const loginResult = await loginResponse.json();

          if (loginResult.success) {
            login(loginResult.user, loginResult.token);
            setTimeout(() => {
              if (loginResult.user.user_type === "seller") {
                navigate("/hello-from-vite/saller"); // توجيه البائع
              } else if (loginResult.user.user_type === "admin") {
                navigate("/hello-from-vite/admin"); // توجيه الأدمن
              } else {
                navigate("/hello-from-vite/"); // توجيه الزبون
              }
            }, 1500);
          } else {
            // إذا فشل تسجيل الدخول، التوجيه لصفحة Login
            setTimeout(() => {
              navigate("/hello-from-vite/login");
            }, 1500);
          }
        } catch (loginError) {
          console.error("خطأ في تسجيل الدخول التلقائي:", loginError);
          setTimeout(() => {
            navigate("/hello-from-vite/login");
          }, 1500);
          s;
        }
      } else {
        setError("❌ " + (result.message || "حدث خطأ في التسجيل"));
      }
    } catch (error) {
      setError("❌ خطأ في الاتصال بالخادم");
      console.error("خطأ الاتصال:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          mt: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          bgcolor: "background.paper",
          p: 4,
          borderRadius: 2,
          boxShadow: 1,
          direction: "rtl",
        }}
      >
        {/* أيقونة */}
        <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
          <PersonAdd />
        </Avatar>

        {/* العنوان */}
        <Typography component="h1" variant="h5" sx={{ mb: 3 }}>
          إنشاء حساب جديد
        </Typography>

        {/* رسائل الخطأ والنجاح */}
        {error && (
          <Alert severity="error" sx={{ width: "100%", mb: 2 }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ width: "100%", mb: 2 }}>
            {success}
          </Alert>
        )}

        {/* نموذج التسجيل */}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ width: "100%", mt: 1 }}
        >
          <Grid container spacing={2}>
            {/* الاسم الكامل */}
            <Grid item xs={12} md={6}>
              <TextField
                name="full_name"
                margin="normal"
                required
                fullWidth
                label="الاسم الكامل"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AccountCircle color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* العمر */}
            <Grid item xs={12} md={6}>
              <TextField
                name="age"
                margin="normal"
                required
                fullWidth
                label="العمر"
                type="number"
                inputProps={{ min: 1, max: 100 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Numbers color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* البريد الإلكتروني */}
            <Grid item xs={12} md={6}>
              <TextField
                name="email"
                margin="normal"
                required
                fullWidth
                label="البريد الإلكتروني"
                type="email"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* رقم الهاتف */}
            <Grid item xs={12} md={6}>
              <TextField
                name="phone"
                margin="normal"
                required
                fullWidth
                label="رقم الهاتف"
                type="tel"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Phone color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* العنوان */}
            <Grid item xs={12}>
              <TextField
                name="address"
                margin="normal"
                required
                fullWidth
                label="العنوان"
                multiline
                rows={2}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOn color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* نوع المستخدم */}
            <Grid item xs={12}>
              <TextField
                name="user_type"
                margin="normal"
                required
                fullWidth
                select
                label="نوع المستخدم"
                defaultValue="customer"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Category color="action" />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="customer">👤 عميل</MenuItem>
                <MenuItem value="seller">🏪 بائع</MenuItem>
              </TextField>
            </Grid>

            {/* كلمة المرور */}
            <Grid item xs={12} md={6}>
              <TextField
                name="password"
                margin="normal"
                required
                fullWidth
                label="كلمة المرور"
                type="password"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* تأكيد كلمة المرور */}
            <Grid item xs={12} md={6}>
              <TextField
                name="confirm_password"
                margin="normal"
                required
                fullWidth
                label="تأكيد كلمة المرور"
                type="password"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </Grid>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              mt: 3,
              mb: 2,
              py: 1.5,
              bgcolor: "primary.main",
              "&:hover": { bgcolor: "primary.dark" },
            }}
          >
            {loading ? <CircularProgress size={24} /> : "إنشاء حساب"}
          </Button>

          <Divider sx={{ my: 3 }} />

          {/* رابط العودة لتسجيل الدخول */}
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              لديك حساب بالفعل؟{" "}
              <Link href="/hello-from-vite/login" color="primary">
                سجل الدخول
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
