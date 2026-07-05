import { getDashboardStats } from "@/lib/queries/dashboard";
import { KPICard } from "@/components/dashboard/kpi-card";
import { RecentConsultations } from "@/components/dashboard/recent-consultations";
import { Users, UserPlus, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  const completedCount = stats.byStatus?.filter(s => s.status === 'completed').length || 0;
  
  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="font-display text-2xl font-light tracking-tight">Dashboard</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Leads"
          value={stats.total || 0}
          icon={Users}
        />
        <KPICard
          title="New This Week"
          value={stats.newThisWeek || 0}
          icon={UserPlus}
        />
        <KPICard
          title="Completed"
          value={completedCount}
          icon={CheckCircle2}
        />
        <KPICard
          title="Overdue Follow-ups"
          value={stats.pendingFollowups || 0}
          icon={Clock}
          trend={
            (stats.pendingFollowups || 0) > 0 
              ? { value: stats.pendingFollowups || 0, isPositive: false }
              : undefined
          }
          description={(stats.pendingFollowups || 0) > 0 ? "Requires attention" : "All caught up"}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Recent Activity</h3>
            <Link href="/consultations" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "rounded-sm")}>
              View all
            </Link>
          </div>
          <RecentConsultations data={stats.recent || []} />
        </div>
      </div>
    </div>
  );
}
