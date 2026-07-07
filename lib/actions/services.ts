"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createService(data: {
  title: string;
  description: string;
  icon?: string | null;
  details?: string[] | null;
  is_active?: boolean;
}) {
  const supabase = await createClient();

  // Get current max sort_order
  const { data: maxOrderData, error: maxOrderError } = await supabase
    .from("services")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1);

  if (maxOrderError) {
    throw new Error(`Failed to fetch max sort_order: ${maxOrderError.message}`);
  }

  const nextOrder = maxOrderData && maxOrderData.length > 0 ? (maxOrderData[0].sort_order || 0) + 1 : 0;

  const { data: newService, error } = await supabase
    .from("services")
    .insert([
      {
        ...data,
        sort_order: nextOrder,
      },
    ])
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create service: ${error.message}`);
  }

  revalidatePath("/services");
  return newService;
}

export async function updateService(
  id: string,
  data: {
    title?: string;
    description?: string;
    icon?: string | null;
    details?: string[] | null;
    is_active?: boolean;
  }
) {
  const supabase = await createClient();

  const { data: updatedService, error } = await supabase
    .from("services")
    .update(data)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update service: ${error.message}`);
  }

  revalidatePath("/services");
  return updatedService;
}

export async function deleteService(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("services")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to delete service: ${error.message}`);
  }

  revalidatePath("/services");
}

export async function reorderServices(servicesIds: string[]) {
  const supabase = await createClient();

  // Perform updates in a Promise.all to avoid partial upsert issues
  const results = await Promise.all(
    servicesIds.map((id, index) =>
      supabase
        .from("services")
        .update({ sort_order: index })
        .eq("id", id)
    )
  );

  const error = results.find((result) => result.error)?.error;
  if (error) {
    throw new Error(`Failed to reorder services: ${error.message}`);
  }

  revalidatePath("/services");
}
