import { cn } from "@/lib/utils";
import { Check, Circle, Clock, ChevronRight } from "lucide-react";
import { Phase } from "@/types/data";

interface PhaseProgressStepperProps {
  phases: Phase[];
  currentPhase: number;
  onPhaseClick: (phaseId: number) => void;
}

const PhaseProgressStepper = ({ phases, currentPhase, onPhaseClick }: PhaseProgressStepperProps) => {
  const getStepStatus = (phaseId: number) => {
    if (phaseId < currentPhase) return 'completed';
    if (phaseId === currentPhase) return 'current';
    return 'upcoming';
  };

  const statusStyles = {
    completed: {
      circle: "bg-green-600 border-green-600 text-white",
      label: "text-green-700 dark:text-green-400 font-semibold",
      connector: "bg-green-600"
    },
    current: {
      circle: "bg-primary border-primary text-primary-foreground ring-4 ring-primary/20",
      label: "text-primary font-bold",
      connector: "bg-muted"
    },
    upcoming: {
      circle: "bg-muted border-muted-foreground/30 text-muted-foreground",
      label: "text-muted-foreground",
      connector: "bg-muted"
    }
  };

  return (
    <div className="w-full">
      {/* Desktop: Horizontal Stepper */}
      <div className="hidden md:block">
        <div className="relative flex items-center justify-between">
          {phases.slice(0, 4).map((phase, index) => {
            const status = getStepStatus(phase.id);
            const styles = statusStyles[status];
            const isLast = index === 3;

            return (
              <div key={phase.id} className="flex-1 flex items-center">
                <button
                  onClick={() => onPhaseClick(phase.id)}
                  className="flex flex-col items-center group cursor-pointer transition-transform hover:scale-105"
                >
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all",
                      styles.circle
                    )}
                  >
                    {status === 'completed' ? (
                      <Check className="w-6 h-6" />
                    ) : status === 'current' ? (
                      <Clock className="w-6 h-6 animate-pulse" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </div>
                  <span className={cn("mt-2 text-xs sm:text-sm text-center max-w-[100px]", styles.label)}>
                    {phase.shortName}
                  </span>
                  <span className="text-[10px] text-muted-foreground mt-0.5">
                    {phase.duration}
                  </span>
                </button>
                
                {!isLast && (
                  <div className="flex-1 mx-2">
                    <div className={cn("h-1 rounded-full transition-all", styles.connector)} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile: Compact Horizontal */}
      <div className="md:hidden">
        <div className="flex items-center justify-between overflow-x-auto pb-2">
          {phases.slice(0, 4).map((phase, index) => {
            const status = getStepStatus(phase.id);
            const styles = statusStyles[status];
            const isLast = index === 3;

            return (
              <div key={phase.id} className="flex items-center">
                <button
                  onClick={() => onPhaseClick(phase.id)}
                  className="flex flex-col items-center"
                >
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold",
                      styles.circle
                    )}
                  >
                    {status === 'completed' ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      phase.id
                    )}
                  </div>
                  <span className={cn("mt-1 text-[10px] text-center max-w-[60px] truncate", styles.label)}>
                    {phase.shortName}
                  </span>
                </button>
                
                {!isLast && (
                  <ChevronRight className="w-4 h-4 text-muted-foreground mx-1 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PhaseProgressStepper;
