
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
              
              {/* Example of role-specific routes */}
              <Route path="constituency" element={
                <ProtectedRoute allowedRoles={["mla"]}>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Constituency Overview</h1>
                    <p>This is a placeholder for the Constituency Overview page. This would include detailed analytics, maps, and metrics for the entire constituency.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="mandal" element={
                <ProtectedRoute allowedRoles={["mandal_coordinator"]}>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Mandal Overview</h1>
                    <p>This is a placeholder for the Mandal Overview page. This would include detailed information about the mandal, villages, and associated metrics.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="village" element={
                <ProtectedRoute allowedRoles={["village_leader", "nri"]}>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Village Overview</h1>
                    <p>This is a placeholder for the Village Overview page. This would include detailed information about the village, wards, voters, and projects.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="ward" element={
                <ProtectedRoute allowedRoles={["ward_member"]}>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Ward Overview</h1>
                    <p>This is a placeholder for the Ward Overview page. This would include detailed information about the ward, voters, and issues.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              {/* Shared routes with different content based on role */}
              <Route path="issues" element={
                <ProtectedRoute>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Issues & Projects</h1>
                    <p>This is a placeholder for the Issues Management page. The content would adapt based on the user's role and permissions.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="cadre" element={
                <ProtectedRoute allowedRoles={["mla", "mandal_coordinator", "village_leader"]}>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Cadre Management</h1>
                    <p>This is a placeholder for the Cadre Management page. This would allow for managing party workers based on role hierarchy.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="voters" element={
                <ProtectedRoute allowedRoles={["mla", "mandal_coordinator", "village_leader", "ward_member"]}>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Voter Management</h1>
                    <p>This is a placeholder for the Voter Management page. This would include voter database and analytics.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="tasks" element={
                <ProtectedRoute>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Task Management</h1>
                    <p>This is a placeholder for the Task Management page. Content would adapt based on the user's role.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="communication" element={
                <ProtectedRoute>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Communication</h1>
                    <p>This is a placeholder for the Communication page. This would include messaging tools and templates.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="nri-projects" element={
                <ProtectedRoute allowedRoles={["mla", "village_leader"]}>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">NRI Engagement Projects</h1>
                    <p>This is a placeholder for the NRI Projects page. This would show all NRI-supported initiatives.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="contributions" element={
                <ProtectedRoute allowedRoles={["nri"]}>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">My Contributions</h1>
                    <p>This is a placeholder for the NRI Contributions page. This would show all contributions and their impact.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="projects" element={
                <ProtectedRoute allowedRoles={["ward_member", "nri"]}>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">Projects</h1>
                    <p>This is a placeholder for the Projects page. This would show community development projects.</p>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="profile" element={
                <ProtectedRoute>
                  <div className="p-4">
                    <h1 className="text-2xl font-bold mb-4">My Profile</h1>
                    <p>This is a placeholder for the User Profile page. This would include user details and preferences.</p>
                  </div>
                </ProtectedRoute>
              } />
              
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
