import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: { value: number; isPositive: boolean };
}

export function KPICard({ title, value, description, icon: Icon, trend }: KPICardProps) {
  return (
    <Card className="rounded-sm border border-border p-6">
      <div className="flex items-center justify-between">
        <p className="eyebrow">{title}</p>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <p className="mt-3 font-display text-3xl font-light tracking-tight">
        {value}
      </p>
      {(description || trend) && (
        <p className="mt-1 text-xs text-muted-foreground">
          {trend && (
            <span className={cn(
              "font-medium",
              trend.isPositive ? "text-[hsl(var(--status-completed))]" : "text-primary"
            )}>
              {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
            </span>
          )}{" "}
          {description}
        </p>
      )}
    </Card>
  );
}
