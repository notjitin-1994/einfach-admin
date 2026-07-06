"use client";

import { useTransition } from "react";
import { format, isBefore, startOfDay } from "date-fns";
import { completeFollowup } from "@/lib/actions/consultations";
import { FollowupForm } from "./followup-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export type Followup = {
  id: string;
  scheduled_for: string;
  notes: string | null;
  status: string;
};

export function FollowupList({ consultationId, followups }: { consultationId: string; followups: Followup[] }) {
  const [isPending, startTransition] = useTransition();

  const handleComplete = (followupId: string) => {
    startTransition(() => {
      completeFollowup(followupId, consultationId);
    });
  };

  const today = startOfDay(new Date());

  return (
    <Card className="rounded-sm">
      <CardHeader>
        <CardTitle>Follow-ups</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <FollowupForm consultationId={consultationId} />

        <div className="space-y-3">
          {followups.map((followup) => {
            const isCompleted = followup.status === "completed";
            const dueDate = new Date(followup.scheduled_for);
            const isOverdue = !isCompleted && isBefore(startOfDay(dueDate), today);

            return (
              <div 
                key={followup.id} 
                className={cn(
                  "flex flex-col p-3 border rounded-sm",
                  isCompleted ? "bg-muted/50 opacity-70" : "bg-card",
                  isOverdue ? "border-destructive/50" : "border-border"
                )}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => !isCompleted && handleComplete(followup.id)}
                      disabled={isCompleted || isPending}
                      className="text-muted-foreground hover:text-primary disabled:cursor-not-allowed"
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-5 w-5 text-[hsl(var(--status-completed))]" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-sm">
                          {format(dueDate, "MMM d, yyyy")}
                        </span>
                        {isOverdue && (
                          <Badge variant="destructive" className="rounded-sm px-1.5 py-0 text-[10px]">
                            Overdue
                          </Badge>
                        )}
                        {!isOverdue && !isCompleted && (
                          <Badge variant="secondary" className="rounded-sm px-1.5 py-0 text-[10px]">
                            Pending
                          </Badge>
                        )}
                      </div>
                      <p className={cn("text-sm", isCompleted ? "line-through text-muted-foreground" : "")}>
                        {followup.notes}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {followups.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">No follow-ups scheduled.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
