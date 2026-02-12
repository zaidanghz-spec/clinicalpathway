import { createBrowserRouter } from "react-router";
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
import PathwayHistoryPage from "./pages/PathwayHistoryPage";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignUpPage,
  },
  {
    path: "/home",
    Component: HomePage,
  },
  {
    path: "/landing",
    Component: LandingPage,
  },
  {
    path: "/anamnesis",
    Component: AnamnesisPage,
  },
  {
    path: "/anamnesis-guided",
    Component: GuidedAnamnesisPage,
  },
  {
    path: "/pathways",
    Component: PathwayListPage,
  },
  {
    path: "/pathway-checklist/:diseaseId",
    Component: PathwayChecklistPage,
  },
  {
    path: "/pathway-dynamic/:diseaseId",
    Component: DynamicPathwayPage,
  },
  {
    path: "/organ-system",
    Component: OrganSystemPage,
  },
  {
    path: "/emergency",
    Component: EmergencyPage,
  },
  {
    path: "/pathway/:diseaseId",
    Component: PathwayPage,
  },
  {
    path: "/history",
    Component: PathwayHistoryPage,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
