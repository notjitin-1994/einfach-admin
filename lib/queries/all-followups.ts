import { createClient } from "@/lib/supabase/server";

export async function getAllFollowups() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("consultation_followups")
    .select(`
      *,
      consultation:consultations!consultation_followups_consultation_id_fkey(name, email, phone, project_type),
      author:profiles!consultation_followups_author_id_fkey(first_name, last_name, email)
    `)
    .order("due_date", { ascending: true });

  if (error) throw error;
  return data;
}
