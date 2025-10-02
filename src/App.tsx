import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import HomePage from "@/modules/home-page/page";
import { LoginPage } from "@/modules/login-page/page";
import { RegisterPage } from "@/modules/register-page/page";
import RoomsPage from "@/modules/meetings-rooms-page/page";
import BookingsPage from "@/modules/bookin-page/page";
import { useAuthStore } from "@/shared/store/use-auth-store";
import { useEffect } from "react";
import type { ReactNode } from "react";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { token } = useAuthStore();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default function App() {
  const { token, loadUser } = useAuthStore();

  useEffect(() => {
    if (token) {
      loadUser();
    }
  }, [token, loadUser]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      <Route path="/meeting-rooms" element={
        <ProtectedRoute>
          <RoomsPage />
        </ProtectedRoute>
      } />
      
      <Route path="/bookings/:roomId" element={
        <ProtectedRoute>
          <BookingsPage />
        </ProtectedRoute>
      } />
      
      <Route path="/unauthorized" element={<div>Доступ заборонено</div>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
