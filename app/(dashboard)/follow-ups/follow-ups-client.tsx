"use client";

import { useState } from "react";
import { format, isBefore, startOfDay } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle } from "lucide-react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function FollowupsClient({ followups }: { followups: any[] }) {
  const [filter, setFilter] = useState("pending");

  const today = startOfDay(new Date());

  const filtered = followups.filter((f) => {
    const isCompleted = f.completed;
    const isOverdue = !isCompleted && isBefore(startOfDay(new Date(f.due_date)), today);
    
    if (filter === "completed") return isCompleted;
    if (filter === "overdue") return isOverdue;
    if (filter === "pending") return !isCompleted;
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <span className="text-sm font-medium">Filter:</span>
        <Select value={filter} onValueChange={(v) => v && setFilter(v)}>
          <SelectTrigger className="w-[180px] rounded-sm">
            <SelectValue placeholder="Select filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Follow-ups</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="border rounded-sm bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Status</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Lead</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No follow-ups found.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((followup) => {
                const isCompleted = followup.completed;
                const dueDate = new Date(followup.due_date);
                const isOverdue = !isCompleted && isBefore(startOfDay(dueDate), today);
                
                return (
                  <TableRow key={followup.id} className={cn(isCompleted && "bg-muted/30 opacity-70")}>
                    <TableCell>
                      {isCompleted ? (
                        <Badge variant="outline" className="text-[hsl(var(--status-completed))] border-[hsl(var(--status-completed))]/50">Completed</Badge>
                      ) : isOverdue ? (
                        <Badge variant="destructive">Overdue</Badge>
                      ) : (
                        <Badge variant="secondary">Pending</Badge>
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap font-medium">
                      {format(dueDate, "MMM d, yyyy")}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{followup.consultation?.name || "Unknown"}</span>
                        <span className="text-xs text-muted-foreground">{followup.consultation?.email}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm line-clamp-2 max-w-[400px]">
                        {followup.description}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Link 
                        href={`/consultations/${followup.consultation_id}`}
                        className="text-primary hover:underline text-sm font-medium"
                      >
                        View Lead
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
