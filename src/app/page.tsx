import React from 'react';
import { 
  Briefcase, 
  Users, 
  CheckSquare, 
  TrendingUp, 
  ArrowRight,
  MessageSquare,
  UserPlus,
  CheckCircle2,
  LogIn,
  PlusCircle,
  Bot,
  Clock,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

// --- Mock Data ---

const stats = [
  { label: 'Active Cases', value: '24', icon: Briefcase, color: 'bg-indigo-500/10 text-indigo-500' },
  { label: 'New Contacts', value: '12', icon: Users, color: 'bg-emerald-500/10 text-emerald-500' },
  { label: 'Tasks Due Today', value: '7', icon: CheckSquare, color: 'bg-amber-500/10 text-amber-500' },
  { label: 'Win Rate', value: '68%', icon: TrendingUp, color: 'bg-violet-500/10 text-violet-500' },
];

const pipelineStages = [
  { name: 'Intake', count: 5, color: 'bg-slate-500' },
  { name: 'Consultation', count: 4, color: 'bg-blue-500' },
  { name: 'Active', count: 8, color: 'bg-indigo-500' },
  { name: 'Discovery', count: 3, color: 'bg-purple-500' },
  { name: 'Negotiation', count: 4, color: 'bg-amber-500' },
  { name: 'Closed Won', count: 12, color: 'bg-emerald-500' },
  { name: 'Closed Lost', count: 6, color: 'bg-red-500' },
];

const activities = [
  { type: "case_stage_change", message: "Smith v. Anderson moved to Discovery", time: "2 min ago", icon: ArrowRight, color: "text-blue-400" },
  { type: "contact_created", message: "New contact: Maria Garcia added", time: "15 min ago", icon: UserPlus, color: "text-emerald-400" },
  { type: "note_added", message: "Meeting notes added to Johnson Estate case", time: "1 hr ago", icon: MessageSquare, color: "text-indigo-400" },
  { type: "task_completed", message: "File discovery documents — completed", time: "2 hrs ago", icon: CheckCircle2, color: "text-emerald-400" },
  { type: "login", message: "User logged in", time: "3 hrs ago", icon: LogIn, color: "text-slate-400" },
  { type: "case_created", message: "New case: Thompson Custody opened", time: "Yesterday", icon: PlusCircle, color: "text-indigo-400" },
  { type: "agent_action", message: "AI Agent drafted follow-up for Davis case", time: "Yesterday", icon: Bot, color: "text-purple-400" },
  { type: "case_stage_change", message: "Lee Immigration moved to Negotiation", time: "2 days ago", icon: ArrowRight, color: "text-amber-400" }
];

const tasks = [
  { title: "File motion for Summary Judgment", due: "Today", priority: "urgent", case: "Smith v. Anderson" },
  { title: "Client intake call — Garcia", due: "Today", priority: "high", case: "Garcia Immigration" },
  { title: "Review discovery documents", due: "Tomorrow", priority: "medium", case: "Johnson Estate" },
  { title: "Send engagement letter", due: "Feb 12", priority: "low", case: "Thompson Custody" }
];

// --- Components ---

const StatCard = ({ label, value, icon: Icon, color }: any) => (
  <Card>
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">{label}</p>
          <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
        </div>
        <div className={cn("p-3 rounded-xl", color)}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function Dashboard() {
  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Firm Overview</h1>
          <p className="text-slate-400 mt-1">Welcome back, Senior Partner. Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Export Report</Button>
          <Button>Generate AI Insights</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Pipeline Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Case Pipeline</h2>
          <Button variant="ghost" size="sm" className="text-primary">View Kanban</Button>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {pipelineStages.map((stage) => (
              <div key={stage.name} className="flex-1 min-w-[140px] p-4 rounded-xl bg-white/5 border border-[#2F2F2F] relative overflow-hidden group hover:border-primary/50 transition-colors">
                <div className={cn("absolute top-0 left-0 w-1 h-full", stage.color)} />
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{stage.name}</p>
                <div className="flex items-end justify-between mt-2">
                  <span className="text-2xl font-bold text-white">{stage.count}</span>
                  <span className="text-xs text-slate-400">cases</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bottom Grid: Activity & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Feed (2/3) */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
              <Badge variant="info">Live Updates</Badge>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-[#2F2F2F]">
                {activities.map((activity, idx) => (
                  <div key={idx} className="p-4 flex items-start gap-4 hover:bg-white/[0.02] transition-colors">
                    <div className={cn("mt-1 p-2 rounded-lg bg-white/5", activity.color)}>
                      <activity.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-200 leading-relaxed">
                        {activity.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        <span className="text-xs text-slate-500">{activity.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-[#2F2F2F]">
                <Button variant="ghost" className="w-full text-slate-400 hover:text-white">View All Activity</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tasks Widget (1/3) */}
        <div className="space-y-4">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Tasks Due</h2>
              <Badge variant="warning">4 Pending</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              {tasks.map((task, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/5 border border-[#2F2F2F] space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-medium text-white leading-tight">{task.title}</h4>
                    <Badge 
                      variant={
                        task.priority === 'urgent' ? 'error' : 
                        task.priority === 'high' ? 'warning' : 
                        task.priority === 'medium' ? 'info' : 'default'
                      }
                      className="capitalize"
                    >
                      {task.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Briefcase className="w-3 h-3" />
                      <span className="truncate max-w-[120px]">{task.case}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-500 font-medium">
                      <AlertCircle className="w-3 h-3" />
                      <span>{task.due}</span>
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-2">Go to Tasks</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
