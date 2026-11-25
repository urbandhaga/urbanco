import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import AccountPage from './pages/account/AccountPage';
import OrdersPage from './pages/account/OrdersPage';
import ProfilePage from './pages/account/ProfilePage';
import AddressesPage from './pages/account/AddressesPage';
import SearchPage from './pages/SearchPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminCategories from './pages/admin/AdminCategories';
import AdminCoupons from './pages/admin/AdminCoupons';
import AdminLayout from './components/layout/AdminLayout';
import NotFoundPage from './pages/NotFoundPage';
import StaticPage from './pages/StaticPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Main site routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="women" element={<ProductListingPage gender="women" />} />
          <Route path="men" element={<ProductListingPage gender="men" />} />
          <Route path="new-arrivals" element={<ProductListingPage filter="new" />} />
          <Route path="best-sellers" element={<ProductListingPage filter="best" />} />
          <Route path="sale" element={<ProductListingPage filter="sale" />} />
          <Route path="collections/:slug" element={<ProductListingPage />} />
          <Route path="category/:category" element={<ProductListingPage />} />
          <Route path="product/:id" element={<ProductDetailPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="order-confirmation/:orderId" element={<OrderConfirmationPage />} />

          {/* Auth routes */}
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />

          {/* Account routes */}
          <Route path="account" element={<AccountPage />} />
          <Route path="account/orders" element={<OrdersPage />} />
          <Route path="account/profile" element={<ProfilePage />} />
          <Route path="account/addresses" element={<AddressesPage />} />

          {/* Static pages */}
          <Route path="about" element={<StaticPage page="about" />} />
          <Route path="contact" element={<StaticPage page="contact" />} />
          <Route path="privacy-policy" element={<StaticPage page="privacy" />} />
          <Route path="terms-conditions" element={<StaticPage page="terms" />} />
          <Route path="shipping-policy" element={<StaticPage page="shipping" />} />
          <Route path="return-policy" element={<StaticPage page="returns" />} />
          <Route path="exchange-policy" element={<StaticPage page="exchange" />} />
          <Route path="track-order" element={<StaticPage page="track" />} />
          <Route path="faqs" element={<StaticPage page="faqs" />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="coupons" element={<AdminCoupons />} />
        </Route>
      </Routes>
    </>
  );
}
