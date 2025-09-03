import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Button,
} from "@mui/material";
import { ShoppingCart, AccountCircle, PersonAdd } from "@mui/icons-material";

import { useState } from "react";

import { useNavigate } from "react-router-dom";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  return (
    <AppBar
      position="sticky"
      sx={{
        bgcolor: "white",
        color: "primary.main",
        boxShadow: "none",
        borderBottom: "1px solid #eee",
      }}
    >
      <Toolbar>
        {/* 1. الشعار */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            flexGrow: 1,
          }}
        >
          متجر ألعاب الأطفال
        </Typography>
        {/* 2. زر تسجيل الدخول/الحساب */}
        {isLoggedIn ? (
          <IconButton color="inherit" sx={{ mr: 2 }}>
            <Avatar sx={{ bgcolor: "secondary.main", width: 32, height: 32 }}>
              <AccountCircle />
            </Avatar>
          </IconButton>
        ) : (
          <Button
            variant="outlined"
            startIcon={<PersonAdd />}
            sx={{
              mr: 2,
              color: "primary.main",
              borderColor: "primary.main",
              "&:hover": {
                bgcolor: "primary.light",
                borderColor: "primary.dark",
              },
            }}
            onClick={() => navigate("/hello-from-vite/register")}
          >
            تسجيل الدخول
          </Button>
        )}

        {/* 2. زر السلة */}
        <IconButton aria-label="سلة التسوق" color="inherit">
          <Badge badgeContent={0} color="secondary">
            <ShoppingCart />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
