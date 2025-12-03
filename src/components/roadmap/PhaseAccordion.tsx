import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Phase } from "@/types/data";
import { MilestoneData } from "./MilestoneCard";
import MilestoneCard from "./MilestoneCard";
import MilestoneDetailDialog from "./MilestoneDetailDialog";
import { RoleFilterType, getOwnerRole } from "./RoleFilter";
import { Check, Clock, Circle, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface PhaseAccordionProps {
  phases: Phase[];
  milestones: MilestoneData[];
  currentWeek: number;
  activeRole: RoleFilterType;
  defaultOpenPhase?: string;
}

const PhaseAccordion = ({ 
  phases, 
  milestones, 
  currentWeek, 
  activeRole,
  defaultOpenPhase 
}: PhaseAccordionProps) => {
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneData | null>(null);
  const [expandedMilestones, setExpandedMilestones] = useState<Record<number, boolean>>({});

  const getPhaseStatus = (phase: Phase) => {
    if (currentWeek > phase.endWeek) return 'completed';
    if (currentWeek >= phase.startWeek && currentWeek <= phase.endWeek) return 'current';
    return 'upcoming';
  };

  const statusConfig = {
    completed: {
      icon: Check,
      badge: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      label: "Completed"
    },
    current: {
      icon: Clock,
      badge: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 animate-pulse",
      label: "In Progress"
    },
    upcoming: {
      icon: Circle,
      badge: "bg-muted text-muted-foreground",
      label: "Upcoming"
    }
  };

  const getMilestonesForPhase = (phaseId: number) => {
    return milestones
      .filter(m => m.phase === phaseId)
      .filter(m => activeRole === 'all' || getOwnerRole(m.owner).includes(activeRole))
      .sort((a, b) => a.week - b.week);
  };

  const toggleExpandedMilestones = (phaseId: number) => {
    setExpandedMilestones(prev => ({
      ...prev,
      [phaseId]: !prev[phaseId]
    }));
  };

  return (
    <>
      <Accordion 
        type="single" 
        collapsible 
        defaultValue={defaultOpenPhase}
        className="space-y-4"
      >
        {phases.map((phase) => {
          const status = getPhaseStatus(phase);
          const config = statusConfig[status];
          const StatusIcon = config.icon;
          const phaseMilestones = getMilestonesForPhase(phase.id);
          const isExpanded = expandedMilestones[phase.id];
          const visibleMilestones = isExpanded ? phaseMilestones : phaseMilestones.slice(0, 4);
          const hasMoreMilestones = phaseMilestones.length > 4;

          return (
            <AccordionItem
              key={phase.id}
              value={`phase-${phase.id}`}
              className={cn(
                "rounded-xl border-0 overflow-hidden shadow-sm",
                status === 'current' && "ring-2 ring-primary/30"
              )}
              style={{ 
                background: `linear-gradient(135deg, ${phase.color}10 0%, transparent 100%)`,
                borderLeft: `4px solid ${phase.color}`
              }}
            >
              <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/30 [&[data-state=open]>div>svg.accordion-chevron]:rotate-180">
                <div className="flex items-center justify-between w-full gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-md shrink-0"
                      style={{ backgroundColor: phase.color }}
                    >
                      <StatusIcon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-base sm:text-lg">
                        Phase {phase.id}: {phase.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {phase.duration} • Week {phase.startWeek}-{phase.endWeek}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Badge variant="secondary" className={cn("hidden sm:flex", config.badge)}>
                      {config.label}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {phaseMilestones.length} milestones
                    </Badge>
                  </div>
                </div>
              </AccordionTrigger>
              
              <AccordionContent className="px-6 pb-6">
                <p className="text-sm text-muted-foreground mb-4 mt-2">
                  {phase.objective}
                </p>

                {phaseMilestones.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No milestones match the current filter
                  </div>
                ) : (
                  <>
                    <div className="grid gap-3">
                      {visibleMilestones.map((milestone) => (
                        <MilestoneCard
                          key={milestone.id}
                          milestone={milestone}
                          currentWeek={currentWeek}
                          onClick={() => setSelectedMilestone(milestone)}
                        />
                      ))}
                    </div>

                    {hasMoreMilestones && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleExpandedMilestones(phase.id)}
                        className="w-full mt-4 text-muted-foreground hover:text-foreground"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="w-4 h-4 mr-2" />
                            Show fewer milestones
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4 h-4 mr-2" />
                            Show {phaseMilestones.length - 4} more milestones
                          </>
                        )}
                      </Button>
                    )}
                  </>
                )}

                {/* Quick Stats */}
                <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    📋 {phase.keyActivities.length} Activities
                  </span>
                  <span className="flex items-center gap-1">
                    ✅ {phase.deliverables?.length || 0} Deliverables
                  </span>
                  {phase.decisionGate && (
                    <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
                      🚦 Decision Gate
                    </span>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      <MilestoneDetailDialog
        milestone={selectedMilestone}
        isOpen={!!selectedMilestone}
        onClose={() => setSelectedMilestone(null)}
        currentWeek={currentWeek}
      />
    </>
  );
};

export default PhaseAccordion;
