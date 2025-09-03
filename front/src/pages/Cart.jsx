import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Divider,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  IconButton,
  Chip,
  Alert,
  Snackbar,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";
import {
  Add,
  Remove,
  Delete,
  ShoppingCart,
  LocalShipping,
  Payment,
  CheckCircle,
} from "@mui/icons-material";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const [shippingAddresses, setShippingAddresses] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [orderData, setOrderData] = useState({
    shippingAddress: "",
    paymentMethod: "",
  });

  const steps = ["سلة التسوق", "معلومات الشحن والدفع", "تأكيد الطلب"];

  // حساب الإجمالي
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const discount = cartItems.reduce((total, item) => {
    const itemDiscount = item.discount
      ? ((item.price * item.discount) / 100) * item.quantity
      : 0;
    return total + itemDiscount;
  }, 0);
  const total = subtotal - discount;

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleNext = () => {
    if (activeStep === 0 && cartItems.length === 0) {
      setSnackbar({ open: true, message: "السلة فارغة", severity: "warning" });
      return;
    }
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };
  useEffect(() => {
    fetchShippingData();
  }, []);

  const fetchShippingData = async () => {
    setLoadingData(true);
    try {
      const [addressesRes, paymentsRes] = await Promise.all([
        fetch("http://localhost:5000/api/admin/shipping/addresses"),
        fetch("http://localhost:5000/api/admin/shipping/payment-methods"),
      ]);

      const addressesData = await addressesRes.json();
      const paymentsData = await paymentsRes.json();

      if (addressesData.success) setShippingAddresses(addressesData.addresses);
      if (paymentsData.success) setPaymentMethods(paymentsData.paymentMethods);

      // تعيين القيم الافتراضية
      if (addressesData.success && addressesData.addresses.length > 0) {
        setOrderData((prev) => ({
          ...prev,
          shippingAddress: addressesData.addresses[0].name,
        }));
      }

      if (paymentsData.success && paymentsData.paymentMethods.length > 0) {
        setOrderData((prev) => ({
          ...prev,
          paymentMethod: paymentsData.paymentMethods[0].name,
        }));
      }
    } catch (error) {
      console.error("خطأ في تحميل بيانات الشحن:", error);
    } finally {
      setLoadingData(false);
    }
  };

  const handlePlaceOrder = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          customerName: user.full_name, // اسم المستخدم
          totalAmount: total,
          shippingAddress: orderData.shippingAddress,
          paymentMethod: orderData.paymentMethod,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSnackbar({
          open: true,
          message: "تم تأكيد الطلب بنجاح!",
          severity: "success",
        });
        clearCart();
        setActiveStep(2);
      } else {
        setSnackbar({
          open: true,
          message: result.message || "فشل في تأكيد الطلب",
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

  const renderCartStep = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={8}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
          المنتجات ({cartItems.length})
        </Typography>

        {cartItems.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: "center" }}>
            <ShoppingCart
              sx={{ fontSize: 60, color: "text.secondary", mb: 2 }}
            />
            <Typography variant="h6" color="text.secondary">
              سلة التسوق فارغة
            </Typography>
          </Paper>
        ) : (
          cartItems.map((item) => (
            <Card key={item.id} sx={{ mb: 2 }}>
              <CardContent>
                <Grid container alignItems="center" spacing={2}>
                  <Grid item xs={12} sm={3}>
                    <img
                      src={`http://localhost:5000${item.image_url}`}
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "100px",
                        objectFit: "contain",
                        borderRadius: "8px",
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.category}
                    </Typography>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mt: 1,
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity - 1)
                        }
                      >
                        <Remove />
                      </IconButton>

                      <Typography
                        variant="body1"
                        sx={{ minWidth: "40px", textAlign: "center" }}
                      >
                        {item.quantity}
                      </Typography>

                      <IconButton
                        size="small"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity + 1)
                        }
                      >
                        <Add />
                      </IconButton>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={3} sx={{ textAlign: "center" }}>
                    <Typography
                      variant="h6"
                      color="primary"
                      sx={{ fontWeight: "bold" }}
                    >
                      {(
                        (item.price -
                          (item.price * (item.discount || 0)) / 100) *
                        item.quantity
                      ).toLocaleString()}{" "}
                      ل.س
                    </Typography>
                    {item.discount > 0 && (
                      <Chip
                        label={`خصم ${item.discount}%`}
                        color="error"
                        size="small"
                        sx={{ mt: 1 }}
                      />
                    )}
                    <IconButton
                      color="error"
                      onClick={() => removeFromCart(item.id)}
                      sx={{ mt: 1 }}
                    >
                      <Delete />
                    </IconButton>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))
        )}
      </Grid>

      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3, position: "sticky", top: 20 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            ملخص الطلب
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Typography>المجموع:</Typography>
              <Typography>{subtotal.toLocaleString()} ل.س</Typography>
            </Box>

            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Typography>الخصم:</Typography>
              <Typography color="error">
                -{discount.toLocaleString()} ل.س
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <Typography variant="h6">الإجمالي:</Typography>
              <Typography variant="h6" color="primary">
                {total.toLocaleString()} ل.س
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={handleNext}
            disabled={cartItems.length === 0}
          >
            التالي إلى الشحن
          </Button>
        </Paper>
      </Grid>
    </Grid>
  );

  const renderShippingStep = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={8}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
          معلومات الشحن والدفع
        </Typography>

        <Paper sx={{ p: 3 }}>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>عنوان الشحن</InputLabel>
            <Select
              value={orderData.shippingAddress}
              onChange={(e) =>
                setOrderData({ ...orderData, shippingAddress: e.target.value })
              }
              label="عنوان الشحن"
              disabled={loadingData}
            >
              {shippingAddresses.map((address) => (
                <MenuItem key={address.id} value={address.name}>
                  {address.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>طريقة الدفع</InputLabel>
            <Select
              value={orderData.paymentMethod}
              onChange={(e) =>
                setOrderData({ ...orderData, paymentMethod: e.target.value })
              }
              label="طريقة الدفع"
              disabled={loadingData}
            >
              {paymentMethods.map((method) => (
                <MenuItem key={method.id} value={method.name}>
                  {method.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Paper>
      </Grid>

      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            ملخص الطلب
          </Typography>

          {cartItems.map((item) => (
            <Box
              key={item.id}
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Typography variant="body2">
                {item.name} × {item.quantity}
              </Typography>
              <Typography variant="body2">
                {(
                  (item.price - (item.price * (item.discount || 0)) / 100) *
                  item.quantity
                ).toLocaleString()}{" "}
                ل.س
              </Typography>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6">الإجمالي:</Typography>
            <Typography variant="h6" color="primary">
              {total.toLocaleString()} ل.س
            </Typography>
          </Box>

          <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
            <Button variant="outlined" fullWidth onClick={handleBack}>
              رجوع
            </Button>
            <Button variant="contained" fullWidth onClick={handleNext}>
              تأكيد الطلب
            </Button>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );

  const renderConfirmationStep = () => (
    <Paper sx={{ p: 4, textAlign: "center" }}>
      <CheckCircle sx={{ fontSize: 80, color: "success.main", mb: 2 }} />
      <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold" }}>
        تم تأكيد طلبك بنجاح!
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        شكراً لك على شرائك. رقم الطلب: #
        {Math.random().toString(36).substr(2, 9).toUpperCase()}
      </Typography>
      <Button variant="contained" onClick={handlePlaceOrder}>
        متابعة التسوق
      </Button>
    </Paper>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4, direction: "rtl" }}>
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {activeStep === 0 && renderCartStep()}
      {activeStep === 1 && renderShippingStep()}
      {activeStep === 2 && renderConfirmationStep()}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Container>
  );
}
