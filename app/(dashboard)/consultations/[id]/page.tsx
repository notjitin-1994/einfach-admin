import { getConsultationById } from "@/lib/queries/consultations";
import { getNotesForConsultation } from "@/lib/queries/notes";
import { getFollowupsForConsultation } from "@/lib/queries/followups";
import { LeadDetail } from "@/components/consultations/lead-detail";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lead Details | Einfach Admin",
  description: "View and manage lead details",
};

export default async function ConsultationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  
  const [consultation, notes, followups] = await Promise.all([
    getConsultationById(id).catch(() => null),
    getNotesForConsultation(id),
    getFollowupsForConsultation(id),
  ]);

  if (!consultation) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-light tracking-tight">Lead Details</h1>
        <p className="text-muted-foreground mt-1">Manage consultation request and track follow-ups.</p>
      </div>
      <LeadDetail consultation={consultation} notes={notes} followups={followups} />
    </div>
  );
}
