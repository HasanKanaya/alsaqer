import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import { Container } from "@mui/material";
import Header from "./components/layout/Header";
import NotFound from "./pages/NotFound";
import CategoryPage from "./pages/Category/CategoryPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Footer from "./components/layout/Footer";
import RatingAdd from "./pages/Rating/RatingAdd";

import { CartProvider } from "./contexts/CartContext";
import Cart from "./pages/Cart";
import ForTestingOnly from "./pages/ForTestingOnly";
import SallerDashboard from "./pages/Dashboard/Saller/SallerDashboard";
import UserProfile from "./pages/UserProfile";
import Navbar from "./components/layout/Navbar";

import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import ProtectedRoute from "./pages/ProtectedRoute";
import NewsPage from "./pages/newsPage";
import UserOrders from "./pages/UserOrders";
import AdminOrders from "./pages/AdminOrders";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        {/* <Header /> */}
        <Navbar />
        <Container maxWidth="xl" sx={{ py: 3 }}>
          <Routes>
            {/* Admins */}

            <Route
              path="/hello-from-vite/admin"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            {/* Admins */}
            <Route path="/hello-from-vite/" element={<Home />} />
            <Route
              path="/hello-from-vite/category/:categoryId"
              element={<CategoryPage />}
            />
            <Route path="/hello-from-vite/login" element={<LoginPage />} />
            <Route
              path="/hello-from-vite/register"
              element={<RegisterPage />}
            />
            <Route path="/hello-from-vite/add-review" element={<RatingAdd />} />
            <Route path="/hello-from-vite/cart" element={<Cart />} />
            <Route path="/hello-from-vite/profile" element={<UserProfile />} />
            <Route path="/hello-from-vite/hasan" element={<ForTestingOnly />} />
            <Route
              path="/hello-from-vite/saller"
              element={<SallerDashboard />}
            />

            <Route path="/hello-from-vite/news" element={<NewsPage />} />

            <Route path="/hello-from-vite/my-orders" element={<UserOrders />} />
            <Route
              path="/hello-from-vite/admin/orders"
              element={<AdminOrders />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Container>
        <Footer />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
