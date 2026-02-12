import { createBrowserRouter } from "react-router";
import LandingPage from "./pages/LandingPage";
import AnamnesisPage from "./pages/AnamnesisPage";
import OrganSystemPage from "./pages/OrganSystemPage";
import EmergencyPage from "./pages/EmergencyPage";
import PathwayPage from "./pages/PathwayPage";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/anamnesis",
    Component: AnamnesisPage,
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
    path: "*",
    Component: NotFound,
  },
]);
