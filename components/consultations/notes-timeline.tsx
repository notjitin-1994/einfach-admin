import { formatDistanceToNow } from "date-fns";
import { AddNoteForm } from "./add-note-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type Note = {
  id: string;
  content: string;
  created_at: string;
  profiles: {
    first_name: string | null;
    last_name: string | null;
    email: string;
  } | null;
};

export function NotesTimeline({ consultationId, notes }: { consultationId: string; notes: Note[] }) {
  return (
    <Card className="rounded-sm">
      <CardHeader>
        <CardTitle>Notes</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <AddNoteForm consultationId={consultationId} />

        <div className="space-y-4">
          {notes.map((note) => {
            const authorName =
              note.profiles?.first_name && note.profiles?.last_name
                ? `${note.profiles.first_name} ${note.profiles.last_name}`
                : note.profiles?.email || "Unknown";

            return (
              <div key={note.id} className="border-l-2 border-muted pl-4 py-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{authorName}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(note.created_at), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-sm whitespace-pre-wrap text-muted-foreground">{note.content}</p>
              </div>
            );
          })}
          {notes.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">No notes yet.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
