import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Calendar, User, CheckCircle2, Clock, AlertTriangle, Flag } from "lucide-react";

export interface MilestoneData {
  id: string;
  week: number;
  date: string;
  phase: number;
  name: string;
  description: string;
  critical: boolean;
  decisionRequired?: boolean;
  owner: string;
  deliverables?: string[];
  successCriteria?: string[];
}

interface MilestoneCardProps {
  milestone: MilestoneData;
  onClick: () => void;
  currentWeek: number;
}

const MilestoneCard = ({ milestone, onClick, currentWeek }: MilestoneCardProps) => {
  const getStatus = () => {
    if (milestone.week < currentWeek) return 'completed';
    if (milestone.week === currentWeek) return 'current';
    return 'upcoming';
  };

  const status = getStatus();

  const statusConfig = {
    completed: {
      icon: CheckCircle2,
      badge: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      label: "Completed",
      border: "border-l-green-500"
    },
    current: {
      icon: Clock,
      badge: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
      label: "In Progress",
      border: "border-l-blue-500"
    },
    upcoming: {
      icon: Calendar,
      badge: "bg-muted text-muted-foreground",
      label: "Upcoming",
      border: "border-l-muted-foreground/30"
    }
  };

  const config = statusConfig[status];
  const StatusIcon = config.icon;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  return (
    <Card
      onClick={onClick}
      className={cn(
        "p-4 cursor-pointer transition-all hover:shadow-md hover:scale-[1.01] border-l-4",
        config.border,
        milestone.critical && "ring-1 ring-amber-400/50"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className={cn(
            "p-2 rounded-lg shrink-0",
            status === 'completed' && "bg-green-100 dark:bg-green-900/30",
            status === 'current' && "bg-blue-100 dark:bg-blue-900/30",
            status === 'upcoming' && "bg-muted"
          )}>
            <StatusIcon className={cn(
              "w-4 h-4",
              status === 'completed' && "text-green-600 dark:text-green-400",
              status === 'current' && "text-blue-600 dark:text-blue-400",
              status === 'upcoming' && "text-muted-foreground"
            )} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h4 className="font-semibold text-sm truncate">{milestone.name}</h4>
              {milestone.critical && (
                <Flag className="w-3 h-3 text-amber-500 shrink-0" />
              )}
              {milestone.decisionRequired && (
                <AlertTriangle className="w-3 h-3 text-orange-500 shrink-0" />
              )}
            </div>
            
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formatDate(milestone.date)}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-3 h-3" />
                {milestone.owner}
              </span>
            </div>
          </div>
        </div>
        
        <Badge variant="secondary" className={cn("shrink-0 text-[10px]", config.badge)}>
          {config.label}
        </Badge>
      </div>
    </Card>
  );
};

export default MilestoneCard;
