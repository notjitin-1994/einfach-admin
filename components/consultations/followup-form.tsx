"use client";

import { useState, useTransition } from "react";
import { format } from "date-fns";
import { addFollowup } from "@/lib/actions/consultations";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function FollowupForm({ consultationId }: { consultationId: string }) {
  const [description, setDescription] = useState("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !date) return;

    startTransition(async () => {
      try {
        await addFollowup(consultationId, date.toISOString(), description);
        setDescription("");
        setDate(undefined);
      } catch (err) {
        console.error("Failed to add followup:", err);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col space-y-2">
        <Popover>
          <PopoverTrigger render={
            <Button
              variant={"outline"}
              className={cn(
                "w-full justify-start text-left font-normal rounded-sm",
                !date && "text-muted-foreground"
              )}
            />
          }>
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP") : <span>Pick a due date</span>}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
            />
          </PopoverContent>
        </Popover>
      </div>
      <Textarea
        placeholder="Follow-up notes..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={isPending}
        className="min-h-[80px]"
      />
      <div className="flex justify-end">
        <Button type="submit" disabled={isPending || !description.trim() || !date} className="rounded-sm">
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Add Follow-up
        </Button>
      </div>
    </form>
  );
}
