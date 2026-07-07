"use server";

import { createAdminClient, createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

async function requireOwner() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) throw new Error("Not authenticated");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "owner") {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function inviteUser(email: string, role: string) {
  await requireOwner();
  const supabase = await createAdminClient();
  const { data, error } = await supabase.auth.admin.inviteUserByEmail(email, {
    data: { role },
  });

  if (error) throw error;
  revalidatePath("/settings/users");
  return data;
}

export async function updateUserRole(userId: string, role: string) {
  const currentUser = await requireOwner();
  if (userId === currentUser.id) {
    throw new Error("Cannot modify your own role");
  }
  
  const supabase = await createAdminClient();
  const { data, error } = await supabase
    .from("profiles")
    .update({ role })
    .eq("id", userId);

  if (error) throw error;
  revalidatePath("/settings/users");
  return data;
}

export async function removeUser(userId: string) {
  const currentUser = await requireOwner();
  if (userId === currentUser.id) {
    throw new Error("Cannot remove your own account");
  }
  
  const supabase = await createAdminClient();
  
  // Explicitly delete profile first to avoid orphaned records
  const { error: profileError } = await supabase
    .from("profiles")
    .delete()
    .eq("id", userId);
    
  if (profileError) throw profileError;

  const { error } = await supabase.auth.admin.deleteUser(userId);

  if (error) throw error;
  revalidatePath("/settings/users");
}

export async function updateProfile(firstName: string, lastName: string) {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("profiles")
    .update({ first_name: firstName, last_name: lastName })
    .eq("id", user.id);

  if (error) throw error;
  revalidatePath("/settings");
  return data;
}
