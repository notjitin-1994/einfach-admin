import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusConfig = {
  new:       { label: "New",       className: "bg-[hsl(210_100%_56%/0.15)] text-[hsl(210_100%_56%)] border-transparent" },
  contacted: { label: "Contacted", className: "bg-[hsl(35_92%_55%/0.15)] text-[hsl(35_92%_55%)] border-transparent" },
  scheduled: { label: "Scheduled", className: "bg-[hsl(270_60%_60%/0.15)] text-[hsl(270_60%_60%)] border-transparent" },
  completed: { label: "Completed", className: "bg-[hsl(145_63%_42%/0.15)] text-[hsl(145_63%_42%)] border-transparent" },
  cancelled: { label: "Cancelled", className: "bg-muted/30 text-muted-foreground border-transparent" },
} as const;

export function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status as keyof typeof statusConfig] ?? statusConfig.new;
  return (
    <Badge variant="outline" className={cn("rounded-sm text-xs", config.className)}>
      {config.label}
    </Badge>
  );
}
