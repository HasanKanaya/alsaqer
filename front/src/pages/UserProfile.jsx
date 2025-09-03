import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  Avatar,
  Divider,
  InputAdornment,
  IconButton,
  MenuItem,
  Alert,
  Card,
  CardContent,
  CircularProgress,
} from "@mui/material";
import {
  Edit,
  Save,
  Cancel,
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Phone,
  LocationOn,
  Lock,
  Category,
} from "@mui/icons-material";

import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState("");

  const [userData, setUserData] = useState({
    full_name: "",
    age: "",
    email: "",
    phone: "",
    address: "",
    user_type: "",
  });

  const [tempData, setTempData] = useState({});

  // جلب بيانات المستخدم من الخادم
  useEffect(() => {
    if (user?.id) {
      fetchUserData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/profile/${user.id}`
      );
      const result = await response.json();

      if (result.success) {
        setUserData(result.user);
      } else {
        setError("فشل في تحميل البيانات");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  // تفعيل وضع التعديل
  const handleEdit = () => {
    setTempData({ ...userData });
    setEditMode(true);
    setSaveSuccess(false);
    setError("");
  };

  // إلغاء التعديل
  const handleCancel = () => {
    setEditMode(false);
    setShowPassword(false);
    setSaveSuccess(false);
    setError("");
  };

  // حفظ التعديلات
  const handleSave = async () => {
    setSaving(true);
    setError("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/profile/${user.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(tempData),
        }
      );

      const result = await response.json();

      if (result.success) {
        setUserData(tempData);
        setEditMode(false);
        setSaveSuccess(true);

        // تحديث بيانات المستخدم في السياق
        const updatedUser = { ...user, ...tempData };
        login(updatedUser, localStorage.getItem("token"));

        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setError(result.message || "فشل في حفظ التعديلات");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    } finally {
      setSaving(false);
    }
  };

  // تحديث البيانات المؤقتة
  const handleInputChange = (field, value) => {
    setTempData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  if (loading) {
    return (
      <Container
        maxWidth="md"
        sx={{ py: 4, display: "flex", justifyContent: "center" }}
      >
        <CircularProgress />
      </Container>
    );
  }

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning" sx={{ textAlign: "center" }}>
          يرجى تسجيل الدخول لعرض الملف الشخصي
        </Alert>
        <Box sx={{ textAlign: "center", mt: 2 }}>
          <Button
            variant="contained"
            onClick={() => navigate("/hello-from-vite/login")}
          >
            تسجيل الدخول
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* عنوان الصفحة */}
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        align="center"
        sx={{ mb: 4, fontWeight: "bold", color: "primary.main" }}
      >
        الملف الشخصي
      </Typography>

      {saveSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          تم حفظ التعديلات بنجاح!
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 3,
          direction: "rtl",
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        }}
      >
        {/* صورة المستخدم */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Avatar
            sx={{
              width: 120,
              height: 120,
              mb: 2,
              bgcolor: "primary.main",
              fontSize: "2.5rem",
              boxShadow: 3,
            }}
          >
            {userData.full_name?.charAt(0) || "U"}
          </Avatar>
          <Typography variant="h6" color="primary" sx={{ fontWeight: "bold" }}>
            {userData.user_type === "customer" ? "👤 عميل" : "🏪 بائع"}
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* المعلومات الشخصية */}
          <Grid item xs={12}>
            <Card
              variant="outlined"
              sx={{ bgcolor: "white", borderRadius: 2, boxShadow: 1 }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: "primary.main",
                  }}
                >
                  <Person color="primary" /> المعلومات الشخصية
                </Typography>
                <Divider sx={{ mb: 2 }} />

                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="الاسم الكامل"
                      value={editMode ? tempData.full_name : userData.full_name}
                      onChange={(e) =>
                        handleInputChange("full_name", e.target.value)
                      }
                      disabled={!editMode}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Person color="action" />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        "& .MuiInputBase-input": {
                          color: editMode ? "inherit" : "text.primary",
                        },
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="العمر"
                      type="number"
                      value={editMode ? tempData.age : userData.age}
                      onChange={(e) => handleInputChange("age", e.target.value)}
                      disabled={!editMode}
                      InputProps={{
                        inputProps: { min: 1, max: 100 },
                      }}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* معلومات الاتصال */}
          <Grid item xs={12}>
            <Card
              variant="outlined"
              sx={{ bgcolor: "white", borderRadius: 2, boxShadow: 1 }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: "primary.main",
                  }}
                >
                  <Phone color="primary" /> معلومات الاتصال
                </Typography>
                <Divider sx={{ mb: 2 }} />

                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="البريد الإلكتروني"
                      value={userData.email}
                      disabled
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email color="action" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="رقم الهاتف"
                      value={editMode ? tempData.phone : userData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      disabled={!editMode}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Phone color="action" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* العنوان */}
          <Grid item xs={12}>
            <Card
              variant="outlined"
              sx={{ bgcolor: "white", borderRadius: 2, boxShadow: 1 }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: "primary.main",
                  }}
                >
                  <LocationOn color="primary" /> العنوان
                </Typography>
                <Divider sx={{ mb: 2 }} />

                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="العنوان"
                  value={editMode ? tempData.address : userData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  disabled={!editMode}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOn color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </CardContent>
            </Card>
          </Grid>

          {/* نوع المستخدم */}
          <Grid item xs={12}>
            <Card
              variant="outlined"
              sx={{ bgcolor: "white", borderRadius: 2, boxShadow: 1 }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: "primary.main",
                  }}
                >
                  <Category color="primary" /> نوع المستخدم
                </Typography>
                <Divider sx={{ mb: 2 }} />

                <TextField
                  fullWidth
                  select
                  label="نوع المستخدم"
                  value={userData.user_type}
                  disabled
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
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* أزرار التحكم */}
        <Box
          sx={{
            mt: 4,
            display: "flex",
            gap: 2,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {!editMode ? (
            <Button
              variant="contained"
              size="large"
              startIcon={<Edit />}
              onClick={handleEdit}
              sx={{ px: 4, borderRadius: 2 }}
            >
              تعديل البيانات
            </Button>
          ) : (
            <>
              <Button
                variant="contained"
                size="large"
                startIcon={saving ? <CircularProgress size={20} /> : <Save />}
                onClick={handleSave}
                disabled={saving}
                sx={{ px: 4, borderRadius: 2 }}
              >
                {saving ? "جاري الحفظ..." : "حفظ التعديلات"}
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<Cancel />}
                onClick={handleCancel}
                sx={{ px: 4, borderRadius: 2 }}
              >
                إلغاء
              </Button>
            </>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default UserProfile;
