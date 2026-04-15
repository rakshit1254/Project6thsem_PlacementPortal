import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AppliedJobs from "./pages/AppliedJobs";
import CompanyDashboard from "./pages/CompanyDashboard";
import AddJob from "./pages/AddJob";  // ✅ import AddJob page

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  // 🚀 Role-based redirect logic
  const redirectToDashboard = () => {
    if (!user) return <Navigate to="/" />;
    return user.role === "COMPANY" ? (
      <Navigate to="/company-dashboard" />
    ) : (
      <Navigate to="/dashboard" />
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/applied-jobs" element={<AppliedJobs />} />
        <Route path="/company-dashboard" element={<CompanyDashboard />} />
        <Route path="/add-job" element={<AddJob />} />

        {/* Default redirect based on role if path is unknown */}
        <Route path="*" element={redirectToDashboard()} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;