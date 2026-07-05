"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateConsultationStatus(id: string, status: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("consultations")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw error;

  revalidatePath("/consultations");
}
