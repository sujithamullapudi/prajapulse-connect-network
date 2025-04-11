
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import { 
  getMlaMetrics, 
  getMandalMetrics, 
  getVillageMetrics, 
  getWardMetrics, 
  getNriMetrics 
} from "@/components/dashboard/MetricGrid";

// Mock activity data
const getMockActivities = () => {
  const now = new Date();
  return [
    {
      id: "1",
      type: "issue-created" as const,
      actor: "Ramesh Kumar",
      description: "Reported water shortage in East Ward area",
      timestamp: new Date(now.getTime() - 1000 * 60 * 30), // 30 minutes ago
    },
    {
      id: "2",
      type: "task-assigned" as const,
      actor: "Sanjay Gupta",
      description: "Assigned to conduct voter survey in Katheru village",
      timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 2), // 2 hours ago
    },
    {
      id: "3",
      type: "project-contribution" as const,
      actor: "Anil Reddy",
      description: "Contributed ₹75,000 to school renovation project",
      timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 5), // 5 hours ago
    },
    {
      id: "4",
      type: "message-sent" as const,
      actor: "Raj Kumar",
      description: "Sent public rally invitation to all cadre members",
      timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 8), // 8 hours ago
    },
    {
      id: "5",
      type: "issue-resolved" as const,
      actor: "Lakshmi Devi",
      description: "Resolved drainage issue in Rajahmundry Rural",
      timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 24), // 1 day ago
    },
    {
      id: "6",
      type: "voter-update" as const,
      actor: "Venkat Rao",
      description: "Updated 320 voter records in Rajahmundry Rural mandal",
      timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 36), // 1.5 days ago
    },
    {
      id: "7",
      type: "task-completed" as const,
      actor: "Surya Prakash",
      description: "Completed voter outreach program in Ward 7",
      timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 48), // 2 days ago
    },
  ];
};

const DashboardIndex = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    // Simulate API loading
    const loadData = setTimeout(() => {
      setActivities(getMockActivities());
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(loadData);
  }, []);

  // Redirect based on role - let's ensure users are directed to their role-specific pages
  useEffect(() => {
    if (!isLoading && user) {
      // We could add automatic redirects here if needed
      // For example:
      // if (user.role === "mla") navigate("/dashboard/constituency");
    }
  }, [isLoading, user, navigate]);

  const renderRoleDashboard = () => {
    if (!user) return null;

    switch (user.role) {
      case "mla":
        return (
          <>
            <h2 className="text-2xl font-bold mb-6">Constituency Overview</h2>
            {getMlaMetrics(isLoading)}
          </>
        );
      case "mandal_coordinator":
        return (
          <>
            <h2 className="text-2xl font-bold mb-6">Mandal Overview</h2>
            {getMandalMetrics(isLoading)}
          </>
        );
      case "village_leader":
        return (
          <>
            <h2 className="text-2xl font-bold mb-6">Village Overview</h2>
            {getVillageMetrics(isLoading)}
          </>
        );
      case "ward_member":
        return (
          <>
            <h2 className="text-2xl font-bold mb-6">Ward Overview</h2>
            {getWardMetrics(isLoading)}
          </>
        );
      case "nri":
        return (
          <>
            <h2 className="text-2xl font-bold mb-6">My Contributions</h2>
            {getNriMetrics(isLoading)}
          </>
        );
      default:
        return <div>Unknown role dashboard</div>;
    }
  };

  return (
    <div className="space-y-6">
      {renderRoleDashboard()}
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
        <Card className="p-6 col-span-2">
          <ActivityFeed 
            activities={activities} 
            isLoading={isLoading} 
            title="Recent Activity"
          />
        </Card>
        
        <Card className="p-6">
          {isLoading ? (
            <div className="space-y-4">
              <h3 className="font-medium text-base">Quick Actions</h3>
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-9 w-full" />
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="font-medium text-base">Quick Actions</h3>
              <div className="grid gap-2">
                {user?.role === "mla" && (
                  <>
                    <button className="w-full py-2 px-4 bg-brand-500 text-white rounded-md text-sm">
                      Send Message to Cadre
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Review Pending Issues
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Assign New Tasks
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      View Election Insights
                    </button>
                  </>
                )}
                
                {user?.role === "mandal_coordinator" && (
                  <>
                    <button className="w-full py-2 px-4 bg-brand-500 text-white rounded-md text-sm">
                      Manage Village Tasks
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Update Voter Data
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Review Village Issues
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Send Reports to MLA
                    </button>
                  </>
                )}
                
                {user?.role === "village_leader" && (
                  <>
                    <button className="w-full py-2 px-4 bg-brand-500 text-white rounded-md text-sm">
                      Add New Issue
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Update Ward Data
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      View NRI Projects
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Manage Cadre Tasks
                    </button>
                  </>
                )}
                
                {user?.role === "ward_member" && (
                  <>
                    <button className="w-full py-2 px-4 bg-brand-500 text-white rounded-md text-sm">
                      Report New Issue
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Update Voter Info
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      View Tasks
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Send Status Update
                    </button>
                  </>
                )}
                
                {user?.role === "nri" && (
                  <>
                    <button className="w-full py-2 px-4 bg-brand-500 text-white rounded-md text-sm">
                      Browse Projects
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Make Contribution
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      View Village Updates
                    </button>
                    <button className="w-full py-2 px-4 bg-white border border-brand-200 text-brand-700 rounded-md text-sm">
                      Connect with Leaders
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default DashboardIndex;
