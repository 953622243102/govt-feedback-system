import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login       from "./pages/Login";
import District    from "./pages/District";
import City        from "./pages/City";
import MP          from "./pages/MP";
import Dashboard   from "./pages/Dashboard";
import MPDashboard from "./pages/MPDashboard";
import CMDashboard from "./pages/CMDashboard";

// Allows access only if logged in AND role is in allowedRoles
function ProtectedRoute({ children, allowedRoles }) {
  const { auth } = useAuth();
  if (!auth) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(auth.role)) return <Navigate to="/login" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* User-only routes */}
      <Route path="/district" element={
        <ProtectedRoute allowedRoles={["User", "CM"]}>
          <District />
        </ProtectedRoute>
      } />
      <Route path="/city" element={
        <ProtectedRoute allowedRoles={["User", "CM"]}>
          <City />
        </ProtectedRoute>
      } />
      <Route path="/mp" element={
        <ProtectedRoute allowedRoles={["User", "CM"]}>
          <MP />
        </ProtectedRoute>
      } />
      <Route path="/dashboard" element={
        <ProtectedRoute allowedRoles={["User", "CM"]}>
          <Dashboard />
        </ProtectedRoute>
      } />

      {/* MP-only route */}
      <Route path="/mp-dashboard" element={
        <ProtectedRoute allowedRoles={["MP", "CM"]}>
          <MPDashboard />
        </ProtectedRoute>
      } />

      {/* CM-only route */}
      <Route path="/cm-dashboard" element={
        <ProtectedRoute allowedRoles={["CM"]}>
          <CMDashboard />
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  );
}
