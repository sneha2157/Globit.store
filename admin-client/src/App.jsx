import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Users from "./pages/Users";
import HeroSliderManagement from "./pages/HeroSliderManagement";
import CategoryManagement from "./pages/CategoryManagement";
import ContactManagement from './pages/ContactManagement';
import HomepageContentManagement from './pages/HomepageContentManagement';
import ProductSectionManagement from './pages/ProductSectionManagement';
import AdminCancellationListPage from './pages/AdminCancellationListPage';


import { ErrorBoundary } from "react-error-boundary";

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Something went wrong:</p>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // reset the state of your app so the error doesn't happen again
      }}
    >
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/users" element={<Users />} />
            <Route path="/hero-slider" element={<HeroSliderManagement />} />
            <Route path="/categories" element={<CategoryManagement />} />
            <Route path="/contact" element={<ContactManagement />} />
            <Route path="/homepage-content" element={<HomepageContentManagement />} />
            <Route path="/product-sections" element={<ProductSectionManagement />} />
            <Route path="/cancellations" element={<AdminCancellationListPage />} />



          </Route>
        </Route>
      </Routes>
      <ToastContainer />
    </ErrorBoundary>
  );
}
