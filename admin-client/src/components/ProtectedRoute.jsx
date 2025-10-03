import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const adminInfo = localStorage.getItem("adminInfo");

  return adminInfo ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
