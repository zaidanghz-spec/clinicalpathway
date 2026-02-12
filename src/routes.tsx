import { createBrowserRouter } from "react-router";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { PublicRoute } from "./components/PublicRoute";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import HomePage from "./pages/HomePage";
import LandingPage from "./pages/LandingPage";
import AnamnesisPage from "./pages/AnamnesisPage";
import GuidedAnamnesisPage from "./pages/GuidedAnamnesisPage";
import OrganSystemPage from "./pages/OrganSystemPage";
import EmergencyPage from "./pages/EmergencyPage";
import PathwayPage from "./pages/PathwayPage";
import PathwayChecklistPage from "./pages/PathwayChecklistPage";
import PathwayListPage from "./pages/PathwayListPage";
import DynamicPathwayPage from "./pages/DynamicPathwayPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import PathwayHistoryPage from "./pages/PathwayHistoryPage";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: "/login",
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: "/signup",
    element: (
      <PublicRoute>
        <SignUpPage />
      </PublicRoute>
    ),
  },
  {
    path: "/home",
    element: (
      <ProtectedRoute>
        <HomePage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/landing",
    element: (
      <ProtectedRoute>
        <LandingPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/anamnesis",
    element: (
      <ProtectedRoute>
        <AnamnesisPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/anamnesis-guided",
    element: (
      <ProtectedRoute>
        <GuidedAnamnesisPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/pathways",
    element: (
      <ProtectedRoute>
        <PathwayListPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/pathway-checklist/:diseaseId",
    element: (
      <ProtectedRoute>
        <PathwayChecklistPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/pathway-dynamic/:diseaseId",
    element: (
      <ProtectedRoute>
        <DynamicPathwayPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/organ-system",
    element: (
      <ProtectedRoute>
        <OrganSystemPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/emergency",
    element: (
      <ProtectedRoute>
        <EmergencyPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/pathway/:diseaseId",
    element: (
      <ProtectedRoute>
        <PathwayPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin-dashboard",
    element: (
      <ProtectedRoute>
        <AdminDashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/history",
    element: (
      <ProtectedRoute>
        <PathwayHistoryPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    Component: NotFound,
  },
]);