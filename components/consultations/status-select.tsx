"use client";

import { useOptimistic, startTransition } from "react";
import { updateConsultationStatus } from "@/lib/actions/consultations";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function StatusSelect({ id, currentStatus }: { id: string; currentStatus: string }) {
  const [optimisticStatus, addOptimisticStatus] = useOptimistic(
    currentStatus,
    (state: string, newStatus: string) => newStatus
  );

  return (
    <Select
      value={optimisticStatus}
      onValueChange={(value) => {
        if (!value) return;
        startTransition(async () => {
          addOptimisticStatus(value);
          try {
            await updateConsultationStatus(id, value);
            toast.success("Status updated");
          } catch (error) {
            toast.error("Failed to update status");
          }
        });
      }}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="new">New</SelectItem>
        <SelectItem value="contacted">Contacted</SelectItem>
        <SelectItem value="scheduled">Scheduled</SelectItem>
        <SelectItem value="completed">Completed</SelectItem>
        <SelectItem value="cancelled">Cancelled</SelectItem>
      </SelectContent>
    </Select>
  );
}
