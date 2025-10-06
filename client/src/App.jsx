import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserProvider';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProductPage from './pages/ProductPage';
import OrderPage from './pages/OrderPage';
import OrderDetail from './pages/OrderDetail.jsx';
import PaymentPage from './pages/PaymentPage';
import ShippingPage from './pages/ShippingPage'; // Import ShippingPage
import PaymentMethodPage from './pages/PaymentMethodPage'; // Import PaymentMethodPage
import PlaceOrderPage from './pages/PlaceOrderPage'; // Import PlaceOrderPage // Import OrderPage
import ProfilePage from './pages/ProfilePage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import CancelOrderPage from './pages/CancelOrderPage';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminRoute from './components/Admin/AdminRoute';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminProductListPage from './pages/AdminProductListPage';
import AdminProductEditPage from './pages/AdminProductEditPage';
import AdminOrderListPage from './pages/AdminOrderListPage';
import AdminUserListPage from './pages/AdminUserListPage';
import TransactionFailedPage from './pages/TransactionFailedPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import MobileAccessoriesPage from './pages/MobileAccessoriesPage';
import HomeDecorPage from './pages/HomeDecorPage';
import SearchPage from './pages/SearchPage';

function App() {
  return (
    <UserProvider>
      <Router>
        <Header />
        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/orders/:id" element={<OrderDetail />} />
            <Route path="/payment/:orderId" element={<PaymentPage />} />
            <Route path="/shipping" element={<ShippingPage />} /> {/* Add ShippingPage route */}
            <Route path="/paymentmethod" element={<PaymentMethodPage />} /> {/* Add PaymentMethodPage route */}
            <Route path="/placeorder" element={<PlaceOrderPage />} /> {/* Add PlaceOrderPage route */}
            <Route path="/transaction-failed" element={<TransactionFailedPage />} />
            <Route path="/order/confirmation/:orderId" element={<OrderConfirmationPage />} />

            <Route path="/mobile-accessories" element={<MobileAccessoriesPage />} />
            <Route path="/home-decor" element={<HomeDecorPage />} />
            
            {/* User Protected Routes */}
            <Route path="/" element={<ProtectedRoute />}>
              <Route path="profile" element={<ProfilePage />} />
              <Route path="order-history" element={<OrderHistoryPage />} />
              <Route path="orders/:id/cancel" element={<CancelOrderPage />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminRoute />}>
              <Route path="dashboard" element={<AdminDashboardPage />}>
                <Route index element={<Navigate to="products" replace />} />
                <Route path="products" element={<AdminProductListPage />} />
                <Route path="product/:id/edit" element={<AdminProductEditPage />} />
                <Route path="product/create" element={<AdminProductEditPage />} />
                <Route path="orders" element={<AdminOrderListPage />} />
                <Route path="users" element={<AdminUserListPage />} />
              </Route>
            </Route>
          </Routes>
        </main>
        <Footer />
      </Router>
    </UserProvider>
  );
}

export default App;