import { createClient } from "@/lib/supabase/server";

export async function getNotesForConsultation(consultationId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("consultation_notes")
    .select(`
      *,
      profiles:author_id (
        first_name,
        last_name,
        email
      )
    `)
    .eq("consultation_id", consultationId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}
