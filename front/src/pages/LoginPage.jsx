import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
} from "@mui/material";
import { Email, Lock } from "@mui/icons-material";
import { useState } from "react";

import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (result.success) {
        login(result.user, result.token);
        navigate("/hello-from-vite/");
      } else {
        setError(result.message || "فشل تسجيل الدخول");
      }
      // بعد نجاح Login
      if (result.success) {
        localStorage.setItem("token", result.token);

        // التوجيه حسب نوع المستخدم
        if (result.user.user_type === "seller") {
          navigate("/hello-from-vite/saller");
        } else if (result.user.user_type === "admin") {
          navigate("/hello-from-vite/admin");
        } else {
          navigate("/hello-from-vite/");
        }
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          mt: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 4,
          borderRadius: 2,
          boxShadow: 1,
          direction: "rtl",
        }}
      >
        <Typography component="h1" variant="h5">
          تسجيل الدخول
        </Typography>

        {error && (
          <Alert severity="error" sx={{ width: "100%", mt: 2 }}>
            {error}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ mt: 1, width: "100%" }}
        >
          <TextField
            margin="normal"
            required
            fullWidth
            label="البريد الإلكتروني"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{
              startAdornment: <Email color="action" sx={{ mr: 1 }} />,
            }}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="كلمة المرور"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: <Lock color="action" sx={{ mr: 1 }} />,
            }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{ mt: 3, mb: 2 }}
          >
            {loading ? <CircularProgress size={24} /> : "تسجيل الدخول"}
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
