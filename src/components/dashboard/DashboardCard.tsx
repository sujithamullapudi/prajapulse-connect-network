
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface DashboardCardProps {
  title: string;
  icon?: React.ReactNode;
  value?: string | number;
  change?: number;
  trend?: "up" | "down" | "neutral";
  isLoading?: boolean;
  className?: string;
  valueClassName?: string;
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  icon,
  value,
  change,
  trend = "neutral",
  isLoading = false,
  className,
  valueClassName,
  footer,
  children,
}) => {
  const trendColorClass = 
    trend === "up" 
      ? "text-green-500" 
      : trend === "down" 
        ? "text-red-500" 
        : "text-gray-500";

  return (
    <Card className={cn("h-full", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-12 w-full" />
        ) : children ? (
          children
        ) : (
          <div className="space-y-1">
            <div className={cn("text-2xl font-bold", valueClassName)}>{value}</div>
            {(change !== undefined) && (
              <div className={cn("text-xs", trendColorClass)}>
                {trend === "up" ? "↑" : trend === "down" ? "↓" : "="} {Math.abs(change)}%{" "}
                {trend === "up" ? "increase" : trend === "down" ? "decrease" : "no change"}
              </div>
            )}
          </div>
        )}
        {footer && (
          <div className="mt-4 pt-4 border-t text-xs text-muted-foreground">
            {footer}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DashboardCard;
