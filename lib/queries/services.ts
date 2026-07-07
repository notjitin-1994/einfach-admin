import { createClient } from "@/lib/supabase/server";

export async function getServices() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch services: ${error.message}`);
  }

  return data;
}
