import { createClient } from "@/lib/supabase/server";

export async function getFollowupsForConsultation(consultationId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("consultation_followups")
    .select(`
      *,
      profiles:author_id (
        first_name,
        last_name,
        email
      )
    `)
    .eq("consultation_id", consultationId)
    .order("due_date", { ascending: true });

  if (error) throw error;
  return data;
}
