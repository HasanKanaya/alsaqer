import {
  Container,
  Box,
  Typography,
  Rating,
  TextField,
  Button,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export default function RatingAdd() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async () => {
    // التحقق من تسجيل الدخول
    if (!user) {
      setError("يجب تسجيل الدخول لإضافة رأي");
      setTimeout(() => navigate("/hello-from-vite/login"), 2000);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    const reviewData = {
      rating: rating,
      comment: comment,
      user_id: user.id, // إرسال ID المستخدم المسجل
    };

    try {
      const response = await fetch("http://localhost:5000/api/reviews/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reviewData),
      });

      const result = await response.json();
      console.log("📨 استجابة الخادم:", result);

      if (result.success) {
        setSuccess("✅ " + result.message);
        setTimeout(() => {
          navigate("/hello-from-vite/", {
            state: { newReview: { rating, comment } },
          });
        }, 2000);
      } else {
        setError("❌ " + (result.message || "حدث خطأ في نشر الرأي"));
      }
    } catch (error) {
      setError("❌ خطأ في الاتصال بالخادم");
      console.error("خطأ الاتصال:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 6, direction: "rtl" }}>
      <Box
        sx={{
          bgcolor: "background.paper",
          p: 4,
          borderRadius: 2,
          boxShadow: 1,
        }}
      >
        <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
          أضف رأيك
        </Typography>

        {/* رسالة ترحيب للمستخدم */}
        {user && (
          <Alert severity="info" sx={{ mb: 2 }}>
            مرحباً {user.full_name}!
          </Alert>
        )}

        {/* رسائل الخطأ والنجاح */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography variant="body1" sx={{ mb: 1 }}>
            كيف تقيم تجربتك معنا؟
          </Typography>
          <Rating
            value={rating}
            onChange={(e, newValue) => setRating(newValue)}
            size="large"
          />
        </Box>

        <TextField
          label="شاركنا رأيك"
          multiline
          rows={4}
          fullWidth
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          sx={{ mb: 3 }}
        />

        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={handleSubmit}
          disabled={loading || !user}
          sx={{ py: 1.5 }}
        >
          {loading ? <CircularProgress size={24} /> : "نشر الرأي"}
        </Button>

        {/* رسالة إذا لم يكن المستخدم مسجلاً */}
        {!user && (
          <Alert severity="warning" sx={{ mt: 2 }}>
            يجب تسجيل الدخول لإضافة رأي
          </Alert>
        )}
      </Box>
    </Container>
  );
}
