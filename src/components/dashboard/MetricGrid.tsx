
import { ReactNode } from "react";
import { BarChart3, Users, Map, Megaphone, FileText, AlertCircle, Heart, Globe } from "lucide-react";
import DashboardCard from "./DashboardCard";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  change?: number;
  trend?: "up" | "down" | "neutral";
}

interface MetricGridProps {
  items: MetricCardProps[];
  loading?: boolean;
  columns?: number;
}

const MetricGrid: React.FC<MetricGridProps> = ({ 
  items, 
  loading = false,
  columns = 4
}) => {
  return (
    <div className={`grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-${columns}`}>
      {items.map((item, index) => (
        <DashboardCard
          key={index}
          title={item.title}
          value={item.value}
          icon={item.icon}
          change={item.change}
          trend={item.trend}
          isLoading={loading}
        />
      ))}
    </div>
  );
};

export default MetricGrid;

// Pre-configured metric sets for different user roles
export const getMlaMetrics = (isLoading = false) => (
  <MetricGrid
    loading={isLoading}
    items={[
      {
        title: "Total Voters",
        value: "124,578",
        icon: <Users className="h-4 w-4" />,
        change: 2.1,
        trend: "up",
      },
      {
        title: "Active Cadre",
        value: "843",
        icon: <Users className="h-4 w-4" />,
        change: 5.3,
        trend: "up",
      },
      {
        title: "Open Issues",
        value: "127",
        icon: <AlertCircle className="h-4 w-4" />,
        change: 3.8,
        trend: "down",
      },
      {
        title: "NRI Contributions",
        value: "₹24.7L",
        icon: <Heart className="h-4 w-4" />,
        change: 12.6,
        trend: "up",
      },
      {
        title: "Villages",
        value: "42",
        icon: <Map className="h-4 w-4" />,
      },
      {
        title: "Mandals",
        value: "8",
        icon: <Map className="h-4 w-4" />,
      },
      {
        title: "Active Projects",
        value: "23",
        icon: <FileText className="h-4 w-4" />,
        change: 8.2,
        trend: "up",
      },
      {
        title: "Communication Reach",
        value: "89.4K",
        icon: <Megaphone className="h-4 w-4" />,
        change: 15.3,
        trend: "up",
      },
    ]}
  />
);

export const getMandalMetrics = (isLoading = false) => (
  <MetricGrid
    loading={isLoading}
    items={[
      {
        title: "Total Voters",
        value: "36,842",
        icon: <Users className="h-4 w-4" />,
        change: 1.8,
        trend: "up",
      },
      {
        title: "Active Cadre",
        value: "217",
        icon: <Users className="h-4 w-4" />,
        change: 4.1,
        trend: "up",
      },
      {
        title: "Open Issues",
        value: "48",
        icon: <AlertCircle className="h-4 w-4" />,
        change: 2.9,
        trend: "down",
      },
      {
        title: "Villages",
        value: "12",
        icon: <Map className="h-4 w-4" />,
      },
      {
        title: "Active Projects",
        value: "9",
        icon: <FileText className="h-4 w-4" />,
        change: 6.7,
        trend: "up",
      },
      {
        title: "Communication Reach",
        value: "24.6K",
        icon: <Megaphone className="h-4 w-4" />,
        change: 11.8,
        trend: "up",
      },
    ]}
  />
);

export const getVillageMetrics = (isLoading = false) => (
  <MetricGrid
    loading={isLoading}
    items={[
      {
        title: "Total Voters",
        value: "4,326",
        icon: <Users className="h-4 w-4" />,
        change: 1.3,
        trend: "up",
      },
      {
        title: "Active Cadre",
        value: "48",
        icon: <Users className="h-4 w-4" />,
        change: 3.5,
        trend: "up",
      },
      {
        title: "Open Issues",
        value: "17",
        icon: <AlertCircle className="h-4 w-4" />,
        change: 5.2,
        trend: "down",
      },
      {
        title: "Wards",
        value: "8",
        icon: <Map className="h-4 w-4" />,
      },
      {
        title: "NRI Projects",
        value: "4",
        icon: <Globe className="h-4 w-4" />,
        change: 33.3,
        trend: "up",
      },
      {
        title: "Project Funding",
        value: "₹8.2L",
        icon: <Heart className="h-4 w-4" />,
        change: 18.4,
        trend: "up",
      },
    ]}
  />
);

export const getWardMetrics = (isLoading = false) => (
  <MetricGrid
    loading={isLoading}
    items={[
      {
        title: "Total Voters",
        value: "842",
        icon: <Users className="h-4 w-4" />,
      },
      {
        title: "Active Cadre",
        value: "12",
        icon: <Users className="h-4 w-4" />,
        change: 1.0,
        trend: "up",
      },
      {
        title: "Open Issues",
        value: "6",
        icon: <AlertCircle className="h-4 w-4" />,
        change: 2.0,
        trend: "down",
      },
      {
        title: "Projects",
        value: "2",
        icon: <FileText className="h-4 w-4" />,
      },
    ]}
  />
);

export const getNriMetrics = (isLoading = false) => (
  <MetricGrid
    loading={isLoading}
    items={[
      {
        title: "My Contributions",
        value: "₹3.6L",
        icon: <Heart className="h-4 w-4" />,
        change: 22.5,
        trend: "up",
      },
      {
        title: "Projects Supported",
        value: "4",
        icon: <FileText className="h-4 w-4" />,
        change: 33.3,
        trend: "up",
      },
      {
        title: "Available Projects",
        value: "8",
        icon: <FileText className="h-4 w-4" />,
      },
      {
        title: "Village Updates",
        value: "12",
        icon: <Megaphone className="h-4 w-4" />,
        change: 9.1,
        trend: "up",
      },
    ]}
  />
);
