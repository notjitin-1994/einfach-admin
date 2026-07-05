import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/consultations/status-badge";
import { formatDistanceToNow } from "date-fns";
import { Database } from "@/lib/supabase/database.types";

type Consultation = Database["public"]["Tables"]["consultations"]["Row"];

export function RecentConsultations({ data }: { data: Consultation[] }) {
  if (!data || data.length === 0) {
    return (
      <Card className="rounded-sm border border-border p-6 flex flex-col items-center justify-center text-center h-48">
        <p className="text-muted-foreground text-sm">No recent activity</p>
      </Card>
    );
  }

  return (
    <Card className="rounded-sm border border-border">
      <div className="p-6 border-b border-border/50">
        <h3 className="font-medium">Recent Consultations</h3>
        <p className="text-sm text-muted-foreground">Latest submissions from the website.</p>
      </div>
      <div className="p-0">
        <div className="divide-y divide-border/50">
          {data.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
              <div className="flex flex-col gap-1">
                <span className="font-medium text-sm">{item.name}</span>
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(item.created_at), { addSuffix: true })}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {item.source && (
                  <Badge variant="secondary" className="rounded-sm font-normal text-xs bg-muted/50">
                    {item.source}
                  </Badge>
                )}
                <StatusBadge status={item.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
