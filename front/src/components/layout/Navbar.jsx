import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Badge,
} from "@mui/material";
import {
  AccountCircle,
  Login,
  Logout,
  Person,
  Inventory,
  ShoppingBag,
  ShoppingCart,
  AdminPanelSettings,
  Newspaper,
} from "@mui/icons-material";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate("/hello-from-vite/");
  };

  const handleLogin = () => {
    navigate("/hello-from-vite/login");
  };

  const handleRegister = () => {
    navigate("/hello-from-vite/register");
  };

  // حساب عدد المنتجات في السلة
  const cartItemsCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <AppBar position="static" sx={{ bgcolor: "primary.main" }}>
      <Toolbar>
        {/* الجانب الأيمن - الشعار */}
        <Typography
          variant="h5"
          component="div"
          sx={{
            flexGrow: 1,
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
          onClick={() => navigate("/hello-from-vite/")}
        >
          متجر لبيع ألعاب الأطفال
        </Typography>

        {/* الجانب الأيسر - أزرار المستخدم */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {user ? (
            <>
              {/* أيقونة السلة للزبون فقط */}
              {user.user_type === "customer" && (
                <IconButton
                  color="inherit"
                  onClick={() => navigate("/hello-from-vite/cart")}
                  sx={{ ml: 1 }}
                >
                  <Badge badgeContent={cartItemsCount} color="error">
                    <ShoppingCart />
                  </Badge>
                </IconButton>
              )}

              {user.user_type === "customer" && (
                <IconButton
                  color="inherit"
                  onClick={() => navigate("/hello-from-vite/news")}
                  sx={{ ml: 1 }}
                >
                  <Newspaper />
                </IconButton>
              )}

              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu}
                color="inherit"
              >
                <AccountCircle />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  مرحباً، {user.full_name}
                </Typography>
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem
                  onClick={() => {
                    handleClose();
                    navigate("/hello-from-vite/profile");
                  }}
                >
                  <Person sx={{ ml: 1 }} />
                  الملف الشخصي
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <Logout sx={{ ml: 1 }} />
                  تسجيل الخروج
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button
                color="inherit"
                onClick={handleLogin}
                startIcon={<Login />}
                sx={{ ml: 1 }}
              >
                تسجيل الدخول
              </Button>
              <Button
                color="inherit"
                onClick={handleRegister}
                variant="outlined"
                sx={{ borderColor: "white", color: "white" }}
              >
                إنشاء حساب
              </Button>
            </>
          )}
          {user?.user_type === "seller" && (
            <MenuItem
              onClick={() => {
                handleClose();
                navigate("/hello-from-vite/saller");
              }}
            >
              <Inventory sx={{ ml: 1 }} />
              إدارة المنتجات
            </MenuItem>
          )}
          {user?.user_type === "customer" && (
            <MenuItem
              onClick={() => {
                handleClose();
                navigate("/hello-from-vite/my-orders");
              }}
            >
              <ShoppingBag sx={{ ml: 1 }} />
              طلباتي
            </MenuItem>
          )}
          {user?.user_type === "admin" && (
            <MenuItem
              onClick={() => {
                handleClose();
                navigate("/hello-from-vite/admin");
              }}
            >
              <AdminPanelSettings sx={{ ml: 1 }} />
              لوحة التحكم
            </MenuItem>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
