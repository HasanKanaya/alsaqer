import { Button, Typography, Box } from "@mui/material";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Box sx={{ textAlign: "center", mt: 10 }}>
      <Typography variant="h3">404 - الصفحة غير موجودة</Typography>
      <Button
        component={Link}
        to="/hello-from-vite/"
        variant="contained"
        sx={{ mt: 3 }}
      >
        العودة للصفحة الرئيسية
      </Button>
    </Box>
  );
}
