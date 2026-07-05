import { createClient } from "@/lib/supabase/server";

export async function getDashboardStats() {
  const supabase = await createClient();

  // Total consultations
  const { count: total, error: totalError } = await supabase
    .from("consultations")
    .select("*", { count: "exact", head: true });
    
  if (totalError) throw totalError;

  // New this week
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const { count: newThisWeek, error: newThisWeekError } = await supabase
    .from("consultations")
    .select("*", { count: "exact", head: true })
    .gte("created_at", weekAgo.toISOString());
    
  if (newThisWeekError) throw newThisWeekError;

  // Completed consultations
  const { count: completedCount, error: completedCountError } = await supabase
    .from("consultations")
    .select("*", { count: "exact", head: true })
    .eq("status", "completed");
    
  if (completedCountError) throw completedCountError;

  // Recent 5
  const { data: recent, error: recentError } = await supabase
    .from("consultations")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);
    
  if (recentError) throw recentError;

  // Pending follow-ups
  const { count: pendingFollowups, error: pendingFollowupsError } = await supabase
    .from("consultation_followups")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending")
    .lte("scheduled_for", new Date().toISOString());
    
  if (pendingFollowupsError) throw pendingFollowupsError;

  return { total, newThisWeek, completedCount, recent, pendingFollowups };
}
