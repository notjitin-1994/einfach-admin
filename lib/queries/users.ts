import { createClient, createAdminClient } from "@/lib/supabase/server";

export async function getProfiles() {
  const supabase = await createClient();
  const adminAuth = await createAdminClient();

  const { data: profiles, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  const { data: authUsers, error: authError } = await adminAuth.auth.admin.listUsers({
    page: 1,
    perPage: 1000,
  });
  if (authError) throw authError;

  const authUserMap = new Map(authUsers.users.map((u) => [u.id, u]));

  return profiles.map((profile) => {
    const authUser = authUserMap.get(profile.id);
    return {
      ...profile,
      last_sign_in_at: authUser?.last_sign_in_at || profile.created_at,
    };
  });
}
