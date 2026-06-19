import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Services from "../pages/public/Services";
import Projects from "../pages/public/Projects";
import Contact from "../pages/public/Contact";
import Careers from "../pages/public/Careers";
import Team from "../pages/public/Team";
import Testimonials from "../pages/public/Testimonials";
import Gallery from "../pages/public/Gallery";

// Admin Pages
import Login from "../pages/admin/Login";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ProjectsAdmin from "../pages/admin/ProjectsAdmin";
import TeamAdmin from "../pages/admin/TeamAdmin";
import CompanyProfile from "../pages/admin/CompanyProfile";
import UserManagement from "../pages/admin/UserManagement";
import ServicesAdmin from "../pages/admin/ServicesAdmin";
import LeadsManagement from "../pages/admin/LeadsManagement";

// Auth Guard
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>

      {/* ================= PUBLIC ROUTES ================= */}

      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/team" element={<Team />} />
      <Route path="/testimonials" element={<Testimonials />} />
      <Route path="/services" element={<Services />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/careers" element={<Careers />} />

      {/* ================= ADMIN AUTH ================= */}

      <Route path="/admin/login" element={<Login />} />

      {/* ================= ADMIN DASHBOARD ================= */}

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/projects"
        element={
          <ProtectedRoute>
            <ProjectsAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/team"
        element={
          <ProtectedRoute>
            <TeamAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/services"
        element={
          <ProtectedRoute>
            <ServicesAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/leads"
        element={
          <ProtectedRoute>
            <LeadsManagement />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/company-profile"
        element={
          <ProtectedRoute>
            <CompanyProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <ProtectedRoute>
            <UserManagement />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default AppRoutes;