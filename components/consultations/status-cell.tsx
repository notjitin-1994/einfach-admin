"use client";

import { useOptimistic, startTransition } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { updateConsultationStatus } from "@/lib/actions/consultations";
import { StatusBadge } from "./status-badge";
import { toast } from "sonner";
import { Database } from "@/lib/supabase/database.types";

type Consultation = Database["public"]["Tables"]["consultations"]["Row"];

export function StatusCell({ consultation }: { consultation: Consultation }) {
  const [optimisticStatus, addOptimisticStatus] = useOptimistic(
    consultation.status,
    (state: string, newStatus: string) => newStatus
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<button className="focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm ring-offset-background" />}>
        <StatusBadge status={optimisticStatus} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Change status</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {["new", "contacted", "scheduled", "completed", "cancelled"].map((status) => (
          <DropdownMenuItem
            key={status}
            onClick={() => {
              startTransition(async () => {
                addOptimisticStatus(status);
                try {
                  await updateConsultationStatus(consultation.id, status);
                  toast.success("Status updated");
                } catch (error) {
                  toast.error("Failed to update status");
                }
              });
            }}
          >
            <span className="capitalize">{status}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
