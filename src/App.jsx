import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ProfileCreation from "./pages/ProfileCreation";
import CandidateDashboard from "./pages/candidate/CandidateDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import RecruiterSignup from "./pages/recruiter/RecruiterSignup";
import RecruiterLogin from "./pages/recruiter/RecruiterLogin";
import ProtectedRoute from "./components/ProtectedRoute";

import Chatbot from "./components/Chatbot";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            {/* Recruiter Routes */}
            <Route path="/recruiter/login" element={<RecruiterLogin />} />
            <Route path="/recruiter/signup" element={<RecruiterSignup />} />
            <Route
              path="/recruiter/*"
              element={
                <ProtectedRoute>
                  <RecruiterDashboard />
                </ProtectedRoute>
              }
            />

            {/* Candidate Routes */}
            <Route
              path="/profile-creation"
              element={
                <ProtectedRoute>
                  <ProfileCreation />
                </ProtectedRoute>
              }
            />
            <Route
              path="/candidate/*"
              element={
                <ProtectedRoute>
                  <CandidateDashboard />
                </ProtectedRoute>
              }
            />
            
            {/* Admin Routes */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
          <Toaster position="top-right" />
          <Chatbot />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

