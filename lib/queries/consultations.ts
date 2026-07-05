"use server";

import { createClient } from "@/lib/supabase/server";

export async function getConsultations() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("consultations")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getConsultationById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("consultations")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function updateConsultationStatus(id: string, status: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("consultations")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw error;
}
