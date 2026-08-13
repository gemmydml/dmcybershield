import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Services from "./Services";
import Training from "./Training";
import Pricing from "./Pricing";

import Login from "./Login";
import Signup from "./Signup";

import Dashboard from "./Dashboard";
import Academy from "./Academy";
import Billing from "./Billing";
import Certificate from "./Certificate";

import Marketplace from "./Marketplace";
import Membership from "./Membership";
import Profile from "./Profile";
import Settings from "./Settings";

import SocDashboard from "./SocDashboard";

import AdminRoute from "./AdminRoute";
import AdminLayout from "./AdminLayout";
import AdminDashboard from "./AdminDashboard";
import AdminCourses from "./AdminCourses";

function ProtectedRoute({ children }) {
const token = localStorage.getItem("token");

if (!token) {
return <Navigate to="/login" replace />;
}

return children;
}

function AdminPlaceholder({ title }) {
return (
<div
style={{
background: "#0d1628",
border: "1px solid #17324a",
borderRadius: 14,
padding: 30,
color: "#fff",
}}
>
<h1
style={{
color: "#00e5ff",
marginTop: 0,
}}
>
{title}</h1>

  <p
    style={{
      color: "#94a3b8",
    }}
  >
    This section is ready for the next
    administration module.
  </p>
</div>

);
}

export default function App() {
return ( <Routes>
  {/* =========================
      PUBLIC
  ========================= */}

  <Route
    path="/"
    element={<Home />}
  />

  <Route
    path="/about"
    element={<About />}
  />

  <Route
    path="/services"
    element={<Services />}
  />

  <Route
    path="/training"
    element={<Training />}
  />

  <Route
    path="/pricing"
    element={<Pricing />}
  />

  <Route
    path="/contact"
    element={<Contact />}
  />

  <Route
    path="/login"
    element={<Login />}
  />

  <Route
    path="/signup"
    element={<Signup />}
  />


  {/* =========================
      STUDENT / CLIENT
  ========================= */}

  <Route
    path="/dashboard"
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    }
  />

  <Route
    path="/academy"
    element={
      <ProtectedRoute>
        <Academy />
      </ProtectedRoute>
    }
  />

  <Route
    path="/soc"
    element={
      <ProtectedRoute>
        <SocDashboard />
      </ProtectedRoute>
    }
  />

  <Route
    path="/marketplace"
    element={
      <ProtectedRoute>
        <Marketplace />
      </ProtectedRoute>
    }
  />

  <Route
    path="/membership"
    element={
      <ProtectedRoute>
        <Membership />
      </ProtectedRoute>
    }
  />

  <Route
    path="/billing"
    element={
      <ProtectedRoute>
        <Billing />
      </ProtectedRoute>
    }
  />

  <Route
    path="/certificate"
    element={
      <ProtectedRoute>
        <Certificate />
      </ProtectedRoute>
    }
  />

  <Route
    path="/profile"
    element={
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    }
  />

  <Route
    path="/settings"
    element={
      <ProtectedRoute>
        <Settings />
      </ProtectedRoute>
    }
  />


  {/* =========================
      ADMIN
  ========================= */}

  <Route
    path="/admin"
    element={
      <AdminRoute>
        <AdminLayout>
          <AdminDashboard />
        </AdminLayout>
      </AdminRoute>
    }
  />

  <Route
    path="/admin/courses"
    element={
      <AdminRoute>
        <AdminLayout>
          <AdminCourses />
        </AdminLayout>
      </AdminRoute>
    }
  />

  <Route
    path="/admin/modules"
    element={
      <AdminRoute>
        <AdminLayout>
          <AdminPlaceholder title="Module Management" />
        </AdminLayout>
      </AdminRoute>
    }
  />

  <Route
    path="/admin/lessons"
    element={
      <AdminRoute>
        <AdminLayout>
          <AdminPlaceholder title="Lesson Management" />
        </AdminLayout>
      </AdminRoute>
    }
  />

  <Route
    path="/admin/content"
    element={
      <AdminRoute>
        <AdminLayout>
          <AdminPlaceholder title="Content Library" />
        </AdminLayout>
      </AdminRoute>
    }
  />

  <Route
    path="/admin/students"
    element={
      <AdminRoute>
        <AdminLayout>
          <AdminPlaceholder title="Student Management" />
        </AdminLayout>
      </AdminRoute>
    }
  />

  <Route
    path="/admin/progress"
    element={
      <AdminRoute>
        <AdminLayout>
          <AdminPlaceholder title="Student Progress" />
        </AdminLayout>
      </AdminRoute>
    }
  />

  <Route
    path="/admin/certificates"
    element={
      <AdminRoute>
        <AdminLayout>
          <AdminPlaceholder title="Certificate Management" />
        </AdminLayout>
      </AdminRoute>
    }
  />


  {/* =========================
      404
  ========================= */}

  <Route
    path="*"
    element={
      <div
        style={{
          minHeight: "100vh",
          background: "#050816",
          color: "#fff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <h1
          style={{
            color: "#00e5ff",
            fontSize: 56,
            margin: 0,
          }}
        >
          404
        </h1>

        <p
          style={{
            color: "#94a3b8",
          }}
        >
          Page Not Found
        </p>

        <a
          href="/"
          style={{
            color: "#00e5ff",
            textDecoration: "none",
          }}
        >
          Return Home
        </a>
      </div>
    }
  />

</Routes>

);
}
