import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import EmployeeCheckinPage from "./pages/EmployeeCheckinPage";
import HrdAttendancePage from "./pages/HrdAttendancePage";
import ProtectedRoute from "./auth/ProtectedRoute";
import EmployeeHistoryPage from "./pages/EmployeeHistoryPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/employee/checkin"
          element={
            <ProtectedRoute role="EMPLOYEE">
              <EmployeeCheckinPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hrd/attendance"
          element={
            <ProtectedRoute role="HRD">
              <HrdAttendancePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee/history"
          element={
            <ProtectedRoute role="EMPLOYEE">
              <EmployeeHistoryPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
