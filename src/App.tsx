
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import DashboardIndex from "./pages/DashboardIndex";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";

import ConstituencyOverview from "./pages/dashboard/ConstituencyOverview";
import MandalOverview from "./pages/dashboard/MandalOverview";
import VillageOverview from "./pages/dashboard/VillageOverview";
import WardOverview from "./pages/dashboard/WardOverview";
import CadreManagement from "./pages/dashboard/CadreManagement";
import TaskManagement from "./pages/dashboard/TaskManagement";
import VoterManagement from "./pages/dashboard/VoterManagement";
import IssuesManagement from "./pages/dashboard/IssuesManagement";
import Communication from "./pages/dashboard/Communication";
import NRIProjects from "./pages/dashboard/NRIProjects";
import WardManagement from "./pages/dashboard/WardManagement";
import VillageManagement from "./pages/dashboard/VillageManagement";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            
            {/* Protected Dashboard Routes */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardIndex />} />
              
              {/* Constituency Overview - MLA only */}
              <Route path="constituency" element={
                <ProtectedRoute allowedRoles={["mla"]}>
                  <ConstituencyOverview />
                </ProtectedRoute>
              } />
              
              {/* Mandal Overview - Mandal Coordinator only */}
              <Route path="mandal" element={
                <ProtectedRoute allowedRoles={["mandal_coordinator"]}>
                  <MandalOverview />
                </ProtectedRoute>
              } />
              
              {/* Village Management - Mandal Coordinator only */}
              <Route path="villages" element={
                <ProtectedRoute allowedRoles={["mandal_coordinator"]}>
                  <VillageManagement />
                </ProtectedRoute>
              } />
              
              {/* Village Overview - Village Leader and NRI */}
              <Route path="village" element={
                <ProtectedRoute allowedRoles={["village_leader", "nri"]}>
                  <VillageOverview />
                </ProtectedRoute>
              } />
              
              {/* Ward Management - Village Leader only */}
              <Route path="wards" element={
                <ProtectedRoute allowedRoles={["village_leader"]}>
                  <WardManagement />
                </ProtectedRoute>
              } />
              
              {/* Ward Overview - Ward Member */}
              <Route path="ward" element={
                <ProtectedRoute allowedRoles={["ward_member"]}>
                  <WardOverview />
                </ProtectedRoute>
              } />
              
              {/* Cadre Management */}
              <Route path="cadre" element={
                <ProtectedRoute allowedRoles={["mla", "mandal_coordinator", "village_leader"]}>
                  <CadreManagement />
                </ProtectedRoute>
              } />
              
              {/* Task Management */}
              <Route path="tasks" element={
                <ProtectedRoute>
                  <TaskManagement />
                </ProtectedRoute>
              } />
              
              {/* Voter Management */}
              <Route path="voters" element={
                <ProtectedRoute allowedRoles={["mla", "mandal_coordinator", "village_leader", "ward_member"]}>
                  <VoterManagement />
                </ProtectedRoute>
              } />
              
              {/* Issues Management */}
              <Route path="issues" element={
                <ProtectedRoute>
                  <IssuesManagement />
                </ProtectedRoute>
              } />
              
              {/* Communication */}
              <Route path="communication" element={
                <ProtectedRoute>
                  <Communication />
                </ProtectedRoute>
              } />
              
              {/* NRI Projects - MLA, Village Leader, NRI */}
              <Route path="nri-projects" element={
                <ProtectedRoute allowedRoles={["mla", "village_leader", "nri"]}>
                  <NRIProjects />
                </ProtectedRoute>
              } />
              
              {/* NRI Contributions - NRI only */}
              <Route path="contributions" element={
                <ProtectedRoute allowedRoles={["nri"]}>
                  <NRIProjects />
                </ProtectedRoute>
              } />
              
              {/* Projects - Ward Member, NRI */}
              <Route path="projects" element={
                <ProtectedRoute allowedRoles={["ward_member", "nri"]}>
                  <NRIProjects />
                </ProtectedRoute>
              } />
              
              {/* Profile page (common) */}
              <Route path="profile" element={
                <ProtectedRoute>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">My Profile</h1>
                    <p>This is a placeholder for the User Profile page. This would include user details and preferences.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              {/* Settings page (common) */}
              <Route path="settings" element={
                <ProtectedRoute>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Settings</h1>
                    <p>This is a placeholder for the Settings page. This would include application preferences and configuration.</p>
                  </div>
                </ProtectedRoute>
              } />
            </Route>
            
            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </AuthProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
