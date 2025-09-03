import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Alert,
  Button,
} from "@mui/material";
import {
  ShoppingBag,
  CalendarToday,
  Receipt,
  Refresh,
} from "@mui/icons-material";
import { useAuth } from "../contexts/AuthContext";

export default function UserOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:5000/api/orders/user/${user.id}`
      );
      const result = await response.json();

      if (result.success) {
        setOrders(result.orders);
      } else {
        setError("فشل في تحميل الطلبات");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "processing":
        return "warning";
      case "shipped":
        return "info";
      case "cancelled":
        return "error";
      default:
        return "default";
    }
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
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4, direction: "rtl" }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3, gap: 2 }}>
        <ShoppingBag sx={{ fontSize: 40, color: "primary.main" }} />
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          طلباتي
        </Typography>
        <Button
          variant="outlined"
          startIcon={<Refresh />}
          onClick={fetchOrders}
          sx={{ mr: "auto" }}
        >
          تحديث
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {orders.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Receipt
            sx={{ fontSize: 60, color: "text.secondary", mb: 2, opacity: 0.5 }}
          />
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            لا توجد طلبات حتى الآن
          </Typography>
          <Button
            variant="contained"
            onClick={() => (window.location.href = "/hello-from-vite/")}
          >
            البدء بالتسوق
          </Button>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>رقم الطلب</TableCell>
                <TableCell>تاريخ الطلب</TableCell>
                <TableCell>عنوان الشحن</TableCell>
                <TableCell>طريقة الدفع</TableCell>
                <TableCell>المبلغ الإجمالي</TableCell>
                <TableCell>الحالة</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      {order.order_number}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CalendarToday
                        sx={{ fontSize: 16, color: "text.secondary" }}
                      />
                      {new Date(order.created_at).toLocaleDateString("ar-SY")}
                    </Box>
                  </TableCell>
                  <TableCell>{order.shipping_address}</TableCell>
                  <TableCell>{order.payment_method}</TableCell>
                  <TableCell>
                    <Typography
                      sx={{ fontWeight: "bold", color: "primary.main" }}
                    >
                      {order.total_amount.toLocaleString()} ل.س
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={order.status}
                      color={getStatusColor(order.status)}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}
