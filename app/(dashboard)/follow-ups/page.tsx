import { Metadata } from "next";
import { getAllFollowups } from "@/lib/queries/all-followups";
import { FollowupsClient } from "./follow-ups-client";

export const metadata: Metadata = {
  title: "Follow-ups | Einfach Admin",
  description: "Manage your upcoming and overdue follow-ups.",
};

export default async function FollowupsPage() {
  const followups = await getAllFollowups();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-light tracking-tight">Follow-ups</h1>
        <p className="text-muted-foreground mt-1">
          Track upcoming and overdue follow-ups across all leads.
        </p>
      </div>
      <FollowupsClient followups={followups} />
    </div>
  );
}
