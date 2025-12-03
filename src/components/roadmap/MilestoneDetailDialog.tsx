import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, User, FileText, Target, AlertTriangle, CheckCircle2, Flag } from "lucide-react";
import { MilestoneData } from "./MilestoneCard";

interface MilestoneDetailDialogProps {
  milestone: MilestoneData | null;
  isOpen: boolean;
  onClose: () => void;
  currentWeek: number;
}

const MilestoneDetailDialog = ({ milestone, isOpen, onClose, currentWeek }: MilestoneDetailDialogProps) => {
  if (!milestone) return null;

  const getStatus = () => {
    if (milestone.week < currentWeek) return 'completed';
    if (milestone.week === currentWeek) return 'current';
    return 'upcoming';
  };

  const status = getStatus();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      weekday: 'long',
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const statusBadge = {
    completed: { label: "Completed", className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
    current: { label: "In Progress", className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
    upcoming: { label: "Upcoming", className: "bg-muted text-muted-foreground" }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <div className="flex flex-wrap gap-2 mb-2">
              <Badge variant="secondary" className={statusBadge[status].className}>
                {statusBadge[status].label}
              </Badge>
              {milestone.critical && (
                <Badge variant="secondary" className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                  <Flag className="w-3 h-3 mr-1" />
                  Critical
                </Badge>
              )}
              {milestone.decisionRequired && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Decision Gate
                </Badge>
              )}
            </div>
          </div>
          <DialogTitle className="text-xl">{milestone.name}</DialogTitle>
          <DialogDescription className="text-base mt-2">
            {milestone.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Key Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <div>
                <span className="text-muted-foreground">Due Date:</span>
                <p className="font-medium">{formatDate(milestone.date)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <User className="w-4 h-4 text-muted-foreground" />
              <div>
                <span className="text-muted-foreground">Owner:</span>
                <p className="font-medium">{milestone.owner}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Deliverables */}
          {milestone.deliverables && milestone.deliverables.length > 0 && (
            <div>
              <h4 className="font-semibold text-sm flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4 text-primary" />
                Deliverables
              </h4>
              <ul className="space-y-2">
                {milestone.deliverables.map((deliverable, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Success Criteria */}
          {milestone.successCriteria && milestone.successCriteria.length > 0 && (
            <div>
              <h4 className="font-semibold text-sm flex items-center gap-2 mb-3">
                <Target className="w-4 h-4 text-primary" />
                Success Criteria
              </h4>
              <ul className="space-y-2">
                {milestone.successCriteria.map((criteria, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary font-medium">•</span>
                    <span>{criteria}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Week Info */}
          <div className="bg-muted/50 rounded-lg p-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Target Week:</span>
              <Badge variant="outline">Week {milestone.week}</Badge>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-muted-foreground">Phase:</span>
              <Badge variant="outline">Phase {milestone.phase}</Badge>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MilestoneDetailDialog;
