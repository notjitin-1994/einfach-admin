"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { Database } from "@/lib/supabase/database.types";

type ProjectInsert = Database["public"]["Tables"]["projects"]["Insert"];
type ProjectUpdate = Database["public"]["Tables"]["projects"]["Update"];

export async function createProject(data: ProjectInsert) {
  const supabase = await createClient();
  const { data: project, error } = await supabase
    .from("projects")
    .insert(data)
    .select()
    .single();

  if (error) {
    console.error("Error creating project:", error);
    return { error: error.message };
  }

  revalidatePath("/projects");
  return { data: project };
}

export async function updateProject(id: string, data: ProjectUpdate) {
  const supabase = await createClient();
  const { data: project, error } = await supabase
    .from("projects")
    .update(data)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error updating project:", error);
    return { error: error.message };
  }

  revalidatePath("/projects");
  revalidatePath(`/projects/${id}/edit`);
  return { data: project };
}

export async function deleteProject(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("projects").delete().eq("id", id);

  if (error) {
    console.error("Error deleting project:", error);
    return { error: error.message };
  }

  revalidatePath("/projects");
  return { success: true };
}

export async function reorderProjects(updates: { id: string; sort_order: number }[]) {
  const supabase = await createClient();

  for (const update of updates) {
    const { error } = await supabase
      .from("projects")
      .update({ sort_order: update.sort_order })
      .eq("id", update.id);

    if (error) {
      console.error(`Error updating project ${update.id}:`, error);
      return { error: error.message };
    }
  }

  revalidatePath("/projects");
  return { success: true };
}
