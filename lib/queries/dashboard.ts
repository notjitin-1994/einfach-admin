import { createClient } from "@/lib/supabase/server";

export async function getDashboardStats() {
  const supabase = await createClient();

  // Total consultations
  const { count: total } = await supabase
    .from("consultations")
    .select("*", { count: "exact", head: true });

  // New this week
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const { count: newThisWeek } = await supabase
    .from("consultations")
    .select("*", { count: "exact", head: true })
    .gte("created_at", weekAgo.toISOString());

  // By status
  const { data: byStatus } = await supabase
    .from("consultations")
    .select("status");

  // Recent 5
  const { data: recent } = await supabase
    .from("consultations")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);

  // Pending follow-ups
  const { count: pendingFollowups } = await supabase
    .from("consultation_followups")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending")
    .lte("scheduled_for", new Date().toISOString());

  return { total, newThisWeek, byStatus, recent, pendingFollowups };
}
