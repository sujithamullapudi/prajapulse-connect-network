
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";
import { 
  User, 
  MessageSquare, 
  CheckCircle, 
  AlertCircle, 
  Briefcase, 
  Heart,
  FileText,
  ArrowUp,
  MapPin,
  Building2 
} from "lucide-react";

// Activity types
export type ActivityType = 
  | "issue-created" 
  | "issue-resolved" 
  | "task-assigned" 
  | "task-completed" 
  | "message-sent" 
  | "user-joined" 
  | "project-created" 
  | "project-contribution" 
  | "voter-update" 
  | "cadre-promotion";

interface Activity {
  id: string;
  type: ActivityType;
  actor: string;
  description: string;
  timestamp: Date;
  meta?: Record<string, any>;
}

interface ActivityFeedProps {
  activities: Activity[];
  isLoading?: boolean;
  title?: string;
  maxItems?: number;
}

const activityIcons: Record<ActivityType, React.ReactNode> = {
  "issue-created": <AlertCircle className="h-4 w-4 text-amber-500" />,
  "issue-resolved": <CheckCircle className="h-4 w-4 text-green-500" />,
  "task-assigned": <FileText className="h-4 w-4 text-blue-500" />,
  "task-completed": <CheckCircle className="h-4 w-4 text-green-500" />,
  "message-sent": <MessageSquare className="h-4 w-4 text-brand-500" />,
  "user-joined": <User className="h-4 w-4 text-purple-500" />,
  "project-created": <Briefcase className="h-4 w-4 text-indigo-500" />,
  "project-contribution": <Heart className="h-4 w-4 text-red-500" />,
  "voter-update": <Building2 className="h-4 w-4 text-blue-500" />,
  "cadre-promotion": <ArrowUp className="h-4 w-4 text-green-500" />,
};

const getActivityBadge = (type: ActivityType) => {
  const badges: Record<ActivityType, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
    "issue-created": { label: "Issue", variant: "outline" },
    "issue-resolved": { label: "Resolved", variant: "default" },
    "task-assigned": { label: "Task", variant: "outline" },
    "task-completed": { label: "Completed", variant: "default" },
    "message-sent": { label: "Message", variant: "outline" },
    "user-joined": { label: "User", variant: "outline" },
    "project-created": { label: "Project", variant: "outline" },
    "project-contribution": { label: "Contribution", variant: "default" },
    "voter-update": { label: "Voters", variant: "outline" },
    "cadre-promotion": { label: "Promotion", variant: "default" },
  };

  const { label, variant } = badges[type];
  return <Badge variant={variant}>{label}</Badge>;
};

const ActivityFeed: React.FC<ActivityFeedProps> = ({ 
  activities, 
  isLoading = false,
  title = "Recent Activity",
  maxItems = 5
}) => {
  const displayActivities = activities.slice(0, maxItems);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h3 className="font-medium text-base">{title}</h3>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex gap-3">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="font-medium text-base">{title}</h3>
      <div className="space-y-4">
        {displayActivities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <div className="mt-0.5 rounded-full bg-muted p-2">
              {activityIcons[activity.type]}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium">{activity.actor}</p>
                {getActivityBadge(activity.type)}
              </div>
              <p className="text-sm text-muted-foreground">{activity.description}</p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
              </p>
            </div>
          </div>
        ))}
      </div>
      {displayActivities.length === 0 && (
        <div className="text-sm text-muted-foreground py-4 text-center">
          No activity to display
        </div>
      )}
      {activities.length > maxItems && (
        <div className="pt-2">
          <Separator className="my-2" />
          <p className="text-center text-xs text-muted-foreground">
            Showing {maxItems} of {activities.length} activities
          </p>
        </div>
      )}
    </div>
  );
};

export default ActivityFeed;
