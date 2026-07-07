import { createClient } from "@/lib/supabase/server";
import { getProfiles } from "@/lib/queries/users";
import { UserTable } from "@/components/settings/user-table";
import { InviteForm } from "@/components/settings/invite-form";
import { RoleGuard } from "@/components/settings/role-guard";

export const metadata = {
  title: "User Management - Einfach Admin",
  description: "Manage admin users.",
};

export default async function UsersPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const userRole = profile?.role || "viewer";
  const users = userRole === "owner" ? await getProfiles() : [];

  return (
    <RoleGuard userRole={userRole} allowedRoles={["owner"]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold font-fraunces">User Management</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Manage system access and roles for your team.
            </p>
          </div>
          <InviteForm />
        </div>

        <UserTable users={users} currentUserId={user.id} />
      </div>
    </RoleGuard>
  );
}
