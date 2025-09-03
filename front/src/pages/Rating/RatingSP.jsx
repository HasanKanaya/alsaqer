import {
  Box,
  Typography,
  Grid,
  Container,
  Button,
  Paper,
  Avatar,
  Rating,
  CircularProgress,
  Alert,
} from "@mui/material";
import RateReviewIcon from "@mui/icons-material/RateReview";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function RatingSp() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/reviews");
      const result = await response.json();

      if (result.success) {
        setReviews(result.reviews);
      } else {
        setError("فشل في تحميل الآراء");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ py: 6, bgcolor: "background.paper", direction: "rtl" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", mb: 4, textAlign: "center" }}
        >
          آراء عملائنا
        </Typography>

        <Grid container spacing={3}>
          {reviews.map((review) => (
            <Grid item xs={12} md={4} key={review.id}>
              <Paper
                elevation={3}
                sx={{
                  p: 3,
                  height: "100%",
                  borderRadius: 2,
                  textAlign: "right",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Avatar sx={{ bgcolor: "primary.main", ml: 2, mr: 0 }}>
                    {review.full_name ? review.full_name.charAt(0) : "?"}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                      {review.full_name || "مستخدم"}
                    </Typography>
                    <Rating value={review.rating} readOnly />
                  </Box>
                </Box>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {review.comment}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {new Date(review.created_at).toLocaleDateString("ar-SY")}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            variant="outlined"
            startIcon={<RateReviewIcon />}
            sx={{
              px: 4,
              py: 1.5,
              borderColor: "primary.main",
              color: "primary.main",
              "&:hover": { bgcolor: "primary.light" },
            }}
            onClick={() => navigate("/hello-from-vite/add-review")}
          >
            أضف رأيك
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
