import {
  Box,
  Typography,
  Grid,
  IconButton,
  Container,
  TextField,
  Button,
} from "@mui/material";
import { Facebook, Twitter, Instagram, Email } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "primary.dark",
        color: "white",
        py: 6,
        px: 2,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* معلومات المتجر */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
              متجر ألعاب الأطفال
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              نقدم أفضل الألعاب التعليمية والترفيهية للأطفال بجودة عالية وأسعار
              مناسبة
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton sx={{ color: "white" }}>
                <Facebook />
              </IconButton>
              <IconButton sx={{ color: "white" }}>
                <Twitter />
              </IconButton>
              <IconButton sx={{ color: "white" }}>
                <Instagram />
              </IconButton>
              <IconButton sx={{ color: "white" }}>
                <Email />
              </IconButton>
            </Box>
          </Grid>

          {/* روابط سريعة */}
          <Grid item xs={6} md={2}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
              روابط سريعة
            </Typography>
            <Typography variant="body2" sx={{ display: "block", mb: 1 }}>
              الرئيسية
            </Typography>
            <Typography variant="body2" sx={{ display: "block", mb: 1 }}>
              الفئات
            </Typography>
            <Typography variant="body2" sx={{ display: "block", mb: 1 }}>
              من نحن
            </Typography>
          </Grid>

          {/* معلومات الاتصال */}
          <Grid item xs={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
              اتصل بنا
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              info@toyshop.com
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              +963 987 654 321
            </Typography>
            <Typography variant="body2">
              الجمهورية العربية السورية, اللاذقية{" "}
            </Typography>
          </Grid>

          {/* النشرة البريدية */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
              اشترك في نشرتنا
            </Typography>
            <TextField
              variant="outlined"
              placeholder="بريدك الإلكتروني"
              size="small"
              fullWidth
              sx={{
                bgcolor: "white",
                borderRadius: 1,
                mb: 1,
              }}
            />
            <Button
              variant="contained"
              fullWidth
              sx={{
                bgcolor: "secondary.main",
                "&:hover": { bgcolor: "secondary.dark" },
              }}
            >
              اشتراك
            </Button>
          </Grid>
        </Grid>

        {/* حقوق النشر */}
        <Typography
          variant="body2"
          align="center"
          sx={{ mt: 4, pt: 2, borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          © {new Date().getFullYear()} متجر ألعاب الأطفال. جميع الحقوق محفوظة.
        </Typography>
      </Container>
    </Box>
  );
}
