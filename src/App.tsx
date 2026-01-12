import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import { Toaster } from "react-hot-toast";
import Home from "./pages/home/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ResetPassword from "./pages/auth/ResetPassword";
import AdminLayout from "./layouts/AdminLayout";
import AdminHome from "./pages/admin/AdminHome";
import ProtectedRoute from "./components/ProtectedRoute";
import ReceptionistLayout from "./layouts/ReceptionistLayout";
import Unauthorized from "./pages/Unauthorized";
import Logout from "./pages/auth/Logout";
import UnderConstruction from "./pages/UnderConstruction";
import AdminCompanies from "./pages/admin/AdminCompanies";
import AdminUsers from "./pages/admin/AdminUsers";
import Analytics from "./pages/admin/Analytics";
import ReceptionistDashboard from "./pages/receptionist/ReceptionistDashboard";
import VisitQueuePage from "./pages/receptionist/VisitQueue";
import WalkInRegistration from "./pages/receptionist/WalkInRegistration";
import CompanyDirectory from "./pages/receptionist/CompanyDirectory";
import VisitorCheckIn from "./pages/VisitorCheckIn";
import EmployeeLayout from "./layouts/EmployeeLayout";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import CameraDemo from "./pages/demo/CameraDemo";
import VisitorKiosk from "./pages/kiosk/VisitorKiosk";
import LiveCamera from "./pages/receptionist/LiveCamera";


const App = () => {
  return (
    <div>
      <Toaster toastOptions={{
        duration: 4000,
        success: {
          duration: 2000,
        },
        error: {
          duration: 500,
        }
      }}
        position="top-right" />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/kiosk/visitor" element={<VisitorKiosk />} />
          <Route path="/:companyCode" element={<VisitorCheckIn />} />

          {/* Routes protégées pour les admins */}
          <Route element={
            <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route path="/admin/home" element={<AdminHome />} />
            <Route path="/admin/companies" element={<AdminCompanies />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/analytics" element={<Analytics />} />
          </Route>
          {/* Routes protégées pour les admins */}

          {/* Routes protégées pour les réceptionnistes */}
          <Route element={
            <ProtectedRoute allowedRoles={['RECEPTIONIST']}>
              <ReceptionistLayout />
            </ProtectedRoute>
          }>
            <Route path="/receptionist/dashboard" element={<ReceptionistDashboard />} />
            <Route path="/receptionist/visit-queue" element={<VisitQueuePage />} />
            <Route path="/receptionist/walk-in" element={<WalkInRegistration />} />
            <Route path="/receptionist/company-directory" element={<CompanyDirectory />} />
            <Route path="/receptionist/live-camera" element={<LiveCamera />} />
          </Route>
          {/* Routes protégées pour les réceptionnistes */}

          {/* Routes protégées pour les employés */}
          <Route element={
            <ProtectedRoute allowedRoles={['EMPLOYEE']}>
              <EmployeeLayout />
            </ProtectedRoute>
          }>
            <Route path="/employee/home" element={<EmployeeDashboard />} />
          </Route>
          {/* Routes protégées pour les employés */}

          {/* Route demo pour camera (accessible aux admins et réceptionnistes) */}
          <Route element={
            <ProtectedRoute allowedRoles={['SYSTEM_ADMIN', 'RECEPTIONIST']}>
              <div className="min-h-screen"><div /></div>
            </ProtectedRoute>
          }>
            <Route path="/demo/camera" element={<CameraDemo />} />
          </Route>

          <Route path="/logout" element={<Logout />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="*" element={<UnderConstruction />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;