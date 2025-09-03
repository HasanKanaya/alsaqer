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
  Alert,
  Grid,
  IconButton,
  Card,
  CardContent,
  CardActions,
} from "@mui/material";
import { Add, Edit, Delete } from "@mui/icons-material";

export default function ShippingManagement() {
  const [addresses, setAddresses] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [dialogType, setDialogType] = useState(""); // 'address' or 'payment'

  useEffect(() => {
    fetchShippingData();
  }, []);

  const fetchShippingData = async () => {
    try {
      const [addressesRes, paymentsRes] = await Promise.all([
        fetch("http://localhost:5000/api/admin/shipping/addresses"),
        fetch("http://localhost:5000/api/admin/shipping/payment-methods"),
      ]);

      const addressesData = await addressesRes.json();
      const paymentsData = await paymentsRes.json();

      if (addressesData.success) setAddresses(addressesData.addresses);
      if (paymentsData.success) setPaymentMethods(paymentsData.paymentMethods);
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (type, item = null) => {
    setDialogType(type);
    setCurrentItem(item);
    setDialogOpen(true);
    console.log("dialogType set to:", type, "currentItem:", item);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setCurrentItem(null);
    setDialogType("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      description: formData.get("description"),
      is_active: formData.get("is_active") === "on",
    };

    console.log("dialogType before request:", dialogType);
    console.log("currentItem before request:", currentItem);

    try {
      const basePath =
        dialogType === "address" ? "addresses" : "payment-methods";
      const url = currentItem
        ? `http://localhost:5000/api/admin/shipping/${basePath}/${currentItem.id}`
        : `http://localhost:5000/api/admin/shipping/${basePath}`;

      const method = currentItem ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        fetchShippingData();
        handleCloseDialog();
      } else {
        setError(result.message || "فشل في الحفظ");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    }
  };

  const handleToggleStatus = async (type, id, currentStatus) => {
    try {
      const path = type === "address" ? "addresses" : "payment-methods";
      const response = await fetch(
        `http://localhost:5000/api/admin/shipping/${path}/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ is_active: !currentStatus }),
        }
      );

      const result = await response.json();

      if (result.success) {
        fetchShippingData();
      } else {
        setError("فشل في تحديث الحالة");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm("هل أنت متأكد من الحذف؟")) return;

    try {
      const path = type === "address" ? "addresses" : "payment-methods";
      const response = await fetch(
        `http://localhost:5000/api/admin/shipping/${path}/${id}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (result.success) {
        fetchShippingData();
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
        <Typography>جاري التحميل...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        إدارة الشحن والدفع
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* عناوين الشحن */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="h5">عناوين الشحن</Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => handleOpenDialog("address")}
              >
                إضافة عنوان
              </Button>
            </Box>

            {addresses.map((address) => (
              <Card key={address.id} sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {address.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    {address.description}
                  </Typography>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={address.is_active}
                        onChange={() =>
                          handleToggleStatus(
                            "address",
                            address.id,
                            address.is_active
                          )
                        }
                      />
                    }
                    label={address.is_active ? "نشط" : "غير نشط"}
                  />
                </CardContent>
                <CardActions>
                  <IconButton
                    size="small"
                    onClick={() => handleOpenDialog("address", address)}
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleDelete("address", address.id)}
                  >
                    <Delete />
                  </IconButton>
                </CardActions>
              </Card>
            ))}
          </Paper>
        </Grid>

        {/* طرق الدفع */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="h5">طرق الدفع</Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => handleOpenDialog("payment")}
              >
                إضافة طريقة دفع
              </Button>
            </Box>

            {paymentMethods.map((method) => (
              <Card key={method.id} sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {method.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    {method.description}
                  </Typography>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={method.is_active}
                        onChange={() =>
                          handleToggleStatus(
                            "payment",
                            method.id,
                            method.is_active
                          )
                        }
                      />
                    }
                    label={method.is_active ? "نشط" : "غير نشط"}
                  />
                </CardContent>
                <CardActions>
                  <IconButton
                    size="small"
                    onClick={() => handleOpenDialog("payment", method)}
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleDelete("payment", method.id)}
                  >
                    <Delete />
                  </IconButton>
                </CardActions>
              </Card>
            ))}
          </Paper>
        </Grid>
      </Grid>

      {/* Dialog للإضافة/التعديل */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {currentItem ? "تعديل" : "إضافة"}{" "}
          {dialogType === "address" ? "عنوان" : "طريقة دفع"}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              name="name"
              label="الاسم"
              defaultValue={currentItem?.name}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              name="description"
              label="الوصف"
              defaultValue={currentItem?.description}
              fullWidth
              margin="normal"
              multiline
              rows={3}
            />
            <FormControlLabel
              control={
                <Switch
                  name="is_active"
                  defaultChecked={currentItem ? currentItem.is_active : true}
                />
              }
              label="نشط"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>إلغاء</Button>
            <Button type="submit" variant="contained">
              {currentItem ? "تعديل" : "إضافة"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
