"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateStatus(id: string, status: string) {
  try {
    const supabase = await createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) throw new Error("Unauthorized");

    const { error } = await supabase
      .from("consultations")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) throw error;
    
    const { error: actError } = await supabase.from("activity_log").insert({
      action: "Status Updated",
      entity_type: "consultation",
      entity_id: id,
      user_id: userData.user.id,
      details: { new_status: status }
    });
    if (actError) throw actError;

    revalidatePath("/consultations");
    revalidatePath(`/consultations/${id}`);
  } catch (error) {
    console.error("SERVER ACTION ERROR inside updateStatus:", error);
    throw error;
  }
}

export const updateConsultationStatus = updateStatus;

export async function addNote(consultationId: string, content: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("consultation_notes")
    .insert({
      consultation_id: consultationId,
      author_id: userData.user.id,
      content: content,
    });
    
  if (error) throw error;
  
  await supabase.from("activity_log").insert({
    action: "Note Added",
    entity_type: "consultation",
    entity_id: consultationId,
    user_id: userData.user.id,
    details: { note_excerpt: content.substring(0, 50) }
  });

  revalidatePath(`/consultations/${consultationId}`);
}

export async function addFollowup(consultationId: string, dueDate: string, description: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) throw new Error("Unauthorized");
  
  const { error } = await supabase
    .from("consultation_followups")
    .insert({
      consultation_id: consultationId,
      due_date: dueDate,
      description: description,
      completed: false,
      author_id: userData.user.id
    });
    
  if (error) throw error;
  
  await supabase.from("activity_log").insert({
    action: "Follow-up Added",
    entity_type: "consultation",
    entity_id: consultationId,
    user_id: userData.user.id,
    details: { due_date: dueDate }
  });

  revalidatePath(`/consultations/${consultationId}`);
}

export async function completeFollowup(followupId: string, consultationId: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) throw new Error("Unauthorized");
  
  const { error } = await supabase
    .from("consultation_followups")
    .update({ completed: true, completed_at: new Date().toISOString() })
    .eq("id", followupId);
    
  if (error) throw error;
  
  revalidatePath(`/consultations/${consultationId}`);
}

export async function deleteConsultation(id: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) throw new Error("Unauthorized");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .single();

  if (profile?.role !== "owner") throw new Error("Unauthorized - Owner only");
  
  const { error } = await supabase
    .from("consultations")
    .delete()
    .eq("id", id);
    
  if (error) throw error;
  
  revalidatePath("/consultations");
}
