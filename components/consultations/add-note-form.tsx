"use client";

import { useState, useTransition } from "react";
import { addNote } from "@/lib/actions/consultations";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

export function AddNoteForm({ consultationId }: { consultationId: string }) {
  const [content, setContent] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    startTransition(async () => {
      try {
        await addNote(consultationId, content);
        setContent("");
      } catch (err) {
        console.error("Failed to add note:", err);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        placeholder="Add a note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={isPending}
        className="min-h-[100px]"
      />
      <div className="flex justify-end">
        <Button type="submit" disabled={isPending || !content.trim()} className="rounded-sm">
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Post Note
        </Button>
      </div>
    </form>
  );
}
