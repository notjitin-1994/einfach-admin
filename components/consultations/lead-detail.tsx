import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusSelect } from "./status-select";
import { NotesTimeline, type Note } from "./notes-timeline";
import { FollowupList, type Followup } from "./followup-list";
import { Database } from "@/lib/supabase/database.types";

type Consultation = Database["public"]["Tables"]["consultations"]["Row"];

export function LeadDetail({
  consultation,
  notes,
  followups,
}: {
  consultation: Consultation;
  notes: Note[];
  followups: Followup[];
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Column (60%) */}
      <div className="lg:col-span-7 space-y-6">
        <Card className="rounded-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-2xl font-display font-light">Lead Information</CardTitle>
            <StatusSelect id={consultation.id} currentStatus={consultation.status} />
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Name</p>
                <p className="font-medium text-base">{consultation.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Email</p>
                <p className="text-sm">
                  <a href={`mailto:${consultation.email}`} className="text-primary hover:underline">
                    {consultation.email}
                  </a>
                </p>
              </div>
              {consultation.phone && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-sm">{consultation.phone}</p>
                </div>
              )}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Project Type</p>
                <Badge variant="outline" className="rounded-sm font-normal">
                  {consultation.project_type}
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Source</p>
                <Badge variant="secondary" className="rounded-sm font-normal">
                  {consultation.source}
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Submitted On</p>
                <p className="text-sm">{format(new Date(consultation.created_at), "PPP 'at' p")}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Updated On</p>
                <p className="text-sm">{format(new Date(consultation.updated_at), "PPP 'at' p")}</p>
              </div>
            </div>

            {consultation.description && (
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Description</p>
                <div className="bg-muted/30 p-4 rounded-sm border">
                  <p className="text-sm whitespace-pre-wrap">{consultation.description}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Right Column (40%) */}
      <div className="lg:col-span-5 space-y-6">
        <FollowupList consultationId={consultation.id} followups={followups} />
        <NotesTimeline consultationId={consultation.id} notes={notes} />
      </div>
    </div>
  );
}
