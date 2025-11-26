import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import { AuthProvider } from "./context/AuthContext";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
//import ProtectedRoute from "./Route/ProtectedRoute.jsx";
import KudosForm from "./components/KudosForm";
import KudosFeed from "./components/KudosFeed";

import "./styles.css";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
          path="/employee-dashboard"
          element={
            // <ProtectedRoute allowedRoles={["student", "admin"]}>
              <EmployeeDashboard />
            // </ProtectedRoute>
          }
        />

        <Route
          path="/manager-dashboard"
          element={
            // <ProtectedRoute allowedRoles={["mentor", "admin"]}>
              <ManagerDashboard />
            // </ProtectedRoute>
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            // <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            // </ProtectedRoute>
          }
        />
        <Route
          path="/kudos-form"
          element={<KudosForm />}
        />
        <Route
          path="/kudos-feed"
          element={<KudosFeed />}
        />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
