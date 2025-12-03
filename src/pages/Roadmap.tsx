import { useState, useEffect } from "react";
import { P29Data } from "@/data";
import SEOHead from "@/components/common/SEOHead";
import Breadcrumbs from "@/components/navigation/Breadcrumbs";
import QuickLinks from "@/components/common/QuickLinks";
import ContentRecommendations from "@/components/recommendations/ContentRecommendations";
import TimelineContextBanner from "@/components/landing/TimelineContextBanner";
import PhaseProgressStepper from "@/components/roadmap/PhaseProgressStepper";
import RoleFilter, { RoleFilterType } from "@/components/roadmap/RoleFilter";
import PhaseAccordion from "@/components/roadmap/PhaseAccordion";
import UpcomingMilestones from "@/components/roadmap/UpcomingMilestones";
import FiscalYearSelector from "@/components/roadmap/FiscalYearSelector";
import FiscalYearCalculator from "@/components/roadmap/FiscalYearCalculator";
import FiscalYearDisclaimer from "@/components/roadmap/FiscalYearDisclaimer";
import ScenarioRoadmapsAppendix from "@/components/roadmap/ScenarioRoadmapsAppendix";
import { FileText, Target, Download, ChevronDown } from "lucide-react";
import { getCurrentWeek, getCurrentQuarter, getMonthsBehind } from "@/utils/dateUtils";
import { Card, CardContent } from "@/components/ui/card";
import { useFiscalYear } from "@/contexts/FiscalYearContext";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";

const Roadmap = () => {
  const [activeRole, setActiveRole] = useState<RoleFilterType>('all');
  const [currentPhase, setCurrentPhase] = useState(1);
  const [advancedToolsOpen, setAdvancedToolsOpen] = useState(false);
  const { getComplianceYearLabel } = useFiscalYear();
  
  const phases = P29Data.phases.getAll();
  const allMilestones = P29Data.milestones.getAll();
  
  // Dynamic date calculations
  const currentWeek = getCurrentWeek();
  const { quarter: currentQuarter, year: currentYear } = getCurrentQuarter();
  const monthsBehind = getMonthsBehind();
  const isSignificantlyBehind = monthsBehind >= 6;

  // Determine current phase based on week
  useEffect(() => {
    const phase = phases.find(p => currentWeek >= p.startWeek && currentWeek <= p.endWeek);
    if (phase) {
      setCurrentPhase(phase.id);
    } else if (currentWeek > phases[phases.length - 1]?.endWeek) {
      setCurrentPhase(phases.length);
    }
  }, [currentWeek, phases]);

  const handlePhaseClick = (phaseId: number) => {
    const element = document.getElementById(`phases-section`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Quick links for roadmap
  const quickLinks = [
    {
      label: 'Download Emergency Action Plan',
      icon: <Download className="h-4 w-4" />,
      onClick: () => {
        alert('PDF generation coming soon! This will download a 6-week critical sprint checklist.');
      },
      variant: 'default' as const,
    },
    {
      label: 'View Templates',
      icon: <FileText className="h-4 w-4" />,
      href: '/templates',
    },
    {
      label: 'Start Readiness Assessment',
      icon: <Target className="h-4 w-4" />,
      href: '/assessment',
    },
  ];

  // Related content recommendations
  const recommendations = [
    {
      id: '1',
      title: 'Template Library',
      description: 'Access ready-to-use templates for each phase of your implementation',
      category: 'Templates',
      url: '/templates',
      icon: '📄',
    },
    {
      id: '2',
      title: 'Role Guides',
      description: 'Understand responsibilities for boards, CFOs, risk owners, and audit teams',
      category: 'Roles',
      url: '/roles',
      icon: '👥',
    },
    {
      id: '3',
      title: 'Resources Hub',
      description: 'Articles, case studies, and best practices from FTSE implementations',
      category: 'Resources',
      url: '/resources',
      icon: '📚',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title={`P29 Implementation Roadmap ${getComplianceYearLabel()}`}
        description="Structured four-phase journey through all stages of Provision 29 compliance. Plan your implementation with our comprehensive framework."
        canonical={`${window.location.origin}/roadmap`}
      />
      
      {/* Breadcrumbs */}
      <div className="container mx-auto px-4 pt-20 md:pt-24 pb-4">
        <Breadcrumbs items={[{ label: 'Implementation Roadmap' }]} />
      </div>
      
      {/* Hero Section - Compact */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-8 md:py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 animate-fade-in">
            P29 Implementation Framework {getComplianceYearLabel()}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mb-4 animate-fade-in max-w-3xl">
            Four phases from foundation to declaration — adapt the timeline to your organisation's starting point
          </p>
          <div className="flex flex-wrap items-center gap-3 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-xs font-medium">
                Week {currentWeek} (Q{currentQuarter} {currentYear})
              </span>
            </div>
            {isSignificantlyBehind && (
              <div className="inline-flex items-center gap-2 bg-destructive/10 px-3 py-1.5 rounded-full border border-destructive/20">
                <span className="text-xs font-medium text-destructive">
                  {monthsBehind} months behind schedule
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Phase Progress Stepper */}
      <section className="py-6 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <Card>
            <CardContent className="py-6">
              <PhaseProgressStepper 
                phases={phases} 
                currentPhase={currentPhase}
                onPhaseClick={handlePhaseClick}
              />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Role Filter */}
      <section className="py-6 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold mb-1">Filter by Role</h2>
              <p className="text-sm text-muted-foreground">View milestones relevant to your role</p>
            </div>
            <RoleFilter activeRole={activeRole} onRoleChange={setActiveRole} />
          </div>
        </div>
      </section>

      {/* Timeline Context Banner */}
      <section className="py-4 px-4">
        <div className="container mx-auto max-w-6xl">
          <TimelineContextBanner variant="info" />
        </div>
      </section>

      {/* Phase Accordions - Main Content */}
      <section id="phases-section" className="py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-xl sm:text-2xl font-bold mb-6">Implementation Phases</h2>
          <PhaseAccordion 
            phases={phases}
            milestones={allMilestones}
            currentWeek={currentWeek}
            activeRole={activeRole}
            defaultOpenPhase={`phase-${currentPhase}`}
          />
        </div>
      </section>

      {/* Upcoming Milestones - Compact */}
      <section className="py-8 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <UpcomingMilestones />
        </div>
      </section>

      {/* Fiscal Year Tools - Collapsible */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <Collapsible open={advancedToolsOpen} onOpenChange={setAdvancedToolsOpen}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Fiscal Year Planning Tools</h2>
                <p className="text-sm text-muted-foreground">Configure timeline for your fiscal year-end</p>
              </div>
              <CollapsibleTrigger asChild>
                <Button variant="outline" size="sm">
                  <ChevronDown className={`w-4 h-4 mr-2 transition-transform ${advancedToolsOpen ? 'rotate-180' : ''}`} />
                  {advancedToolsOpen ? 'Hide' : 'Show'} Tools
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="space-y-6">
              <FiscalYearDisclaimer />
              <FiscalYearSelector />
              <FiscalYearCalculator />
            </CollapsibleContent>
          </Collapsible>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-8 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <QuickLinks links={quickLinks} title="Quick Actions" />
        </div>
      </section>

      {/* Content Recommendations */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <ContentRecommendations items={recommendations} title="Explore Related Content" />
        </div>
      </section>

      {/* Scenario-Specific Roadmaps Appendix */}
      <section className="py-8 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <Collapsible>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Scenario-Specific Roadmaps</h2>
                <p className="text-sm text-muted-foreground">Implementation paths for different starting points</p>
              </div>
              <CollapsibleTrigger asChild>
                <Button variant="outline" size="sm">
                  <ChevronDown className="w-4 h-4 mr-2" />
                  View Scenarios
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent>
              <ScenarioRoadmapsAppendix />
            </CollapsibleContent>
          </Collapsible>
        </div>
      </section>
    </div>
  );
};

export default Roadmap;
