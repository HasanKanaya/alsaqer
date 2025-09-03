import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  IconButton,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
  TextField,
  MenuItem,
  Card,
  CardContent,
  Grid,
  Avatar,
} from "@mui/material";
import {
  Delete,
  Edit,
  Refresh,
  Person,
  Category,
  Email,
  Phone,
  LocationOn,
  Event,
} from "@mui/icons-material";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const AdminUsers = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [deleteDialog, setDeleteDialog] = useState(null);
  const [editDialog, setEditDialog] = useState(null);

  useEffect(() => {
    if (user?.user_type === "seller") {
      fetchUsers();
    }
  }, [user]);

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("http://localhost:5000/api/admin/users");
      const result = await response.json();

      if (result.success) {
        setUsers(result.users);
      } else {
        setError("فشل في تحميل المستخدمين");
      }
    } catch (error) {
      setError("خطأ في الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/users/${deleteDialog.id}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (result.success) {
        setUsers(users.filter((u) => u.id !== deleteDialog.id));
        setSuccess("تم حذف المستخدم بنجاح");
        setDeleteDialog(null);
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.message);
      }
    } catch (error) {
      setError("خطأ في حذف المستخدم");
    }
  };

  const handleUpdateUserType = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/users/${editDialog.id}/type`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ user_type: editDialog.user_type }),
        }
      );

      const result = await response.json();

      if (result.success) {
        setUsers(
          users.map((u) =>
            u.id === editDialog.id
              ? { ...u, user_type: editDialog.user_type }
              : u
          )
        );
        setSuccess("تم تحديث نوع المستخدم بنجاح");
        setEditDialog(null);
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.message);
      }
    } catch (error) {
      setError("خطأ في التحديث");
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (!user || user.user_type !== "seller") {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ textAlign: "center" }}>
          ليس لديك صلاحية للوصول إلى هذه الصفحة
        </Alert>
      </Container>
    );
  }

  const paginatedUsers = users.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* العنوان والإحصائيات */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          align="center"
          sx={{
            fontWeight: "bold",
            color: "primary.main",
            mb: 3,
          }}
        >
          لوحة تحكم المشرف
        </Typography>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <Card sx={{ bgcolor: "primary.main", color: "white" }}>
              <CardContent sx={{ textAlign: "center" }}>
                <Person sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4">{users.length}</Typography>
                <Typography variant="h6">إجمالي المستخدمين</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ bgcolor: "secondary.main", color: "white" }}>
              <CardContent sx={{ textAlign: "center" }}>
                <Category sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4">
                  {users.filter((u) => u.user_type === "customer").length}
                </Typography>
                <Typography variant="h6">عملاء</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ bgcolor: "success.main", color: "white" }}>
              <CardContent sx={{ textAlign: "center" }}>
                <Category sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4">
                  {users.filter((u) => u.user_type === "seller").length}
                </Typography>
                <Typography variant="h6">بائعين</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Paper elevation={3} sx={{ p: 3, borderRadius: 3, direction: "rtl" }}>
        {/* شريط الأدوات */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            إدارة المستخدمين
          </Typography>
          <Button
            variant="contained"
            startIcon={<Refresh />}
            onClick={fetchUsers}
            disabled={loading}
          >
            تحديث
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "primary.light" }}>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                      المستخدم
                    </TableCell>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                      البريد
                    </TableCell>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                      الهاتف
                    </TableCell>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                      النوع
                    </TableCell>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                      تاريخ التسجيل
                    </TableCell>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                      الإجراءات
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedUsers.map((user) => (
                    <TableRow key={user.id} hover>
                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          <Avatar sx={{ bgcolor: "primary.main" }}>
                            {user.full_name?.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle1" fontWeight="bold">
                              {user.full_name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              العمر: {user.age}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <Email fontSize="small" color="action" />
                          {user.email}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <Phone fontSize="small" color="action" />
                          {user.phone}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={
                            user.user_type === "customer"
                              ? "👤 عميل"
                              : "🏪 بائع"
                          }
                          color={
                            user.user_type === "customer"
                              ? "primary"
                              : "secondary"
                          }
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <Event fontSize="small" color="action" />
                          {new Date(user.created_at).toLocaleDateString(
                            "ar-SA"
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <IconButton
                            color="primary"
                            onClick={() => setEditDialog(user)}
                            size="small"
                          >
                            <Edit />
                          </IconButton>
                          <IconButton
                            color="error"
                            onClick={() => setDeleteDialog(user)}
                            size="small"
                          >
                            <Delete />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              component="div"
              count={users.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25]}
              labelRowsPerPage="عدد الصفوف:"
              labelDisplayedRows={({ from, to, count }) =>
                `عرض ${from}-${to} من ${count}`
              }
            />
          </>
        )}
      </Paper>

      {/* dialog حذف */}
      <Dialog
        open={Boolean(deleteDialog)}
        onClose={() => setDeleteDialog(null)}
      >
        <DialogTitle>تأكيد الحذف</DialogTitle>
        <DialogContent>
          <Typography>
            هل أنت متأكد من حذف المستخدم{" "}
            <strong>{deleteDialog?.full_name}</strong>؟
            <br />
            <span style={{ color: "red" }}>
              هذا الإجراء لا يمكن التراجع عنه.
            </span>
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(null)}>إلغاء</Button>
          <Button onClick={handleDeleteUser} color="error" variant="contained">
            حذف
          </Button>
        </DialogActions>
      </Dialog>

      {/* dialog تعديل */}
      <Dialog open={Boolean(editDialog)} onClose={() => setEditDialog(null)}>
        <DialogTitle>تعديل نوع المستخدم</DialogTitle>
        <DialogContent>
          <TextField
            select
            fullWidth
            label="نوع المستخدم"
            value={editDialog?.user_type || ""}
            onChange={(e) =>
              setEditDialog({ ...editDialog, user_type: e.target.value })
            }
            sx={{ mt: 2 }}
          >
            <MenuItem value="customer">👤 عميل</MenuItem>
            <MenuItem value="seller">🏪 بائع</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialog(null)}>إلغاء</Button>
          <Button
            onClick={handleUpdateUserType}
            color="primary"
            variant="contained"
          >
            حفظ
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AdminUsers;
