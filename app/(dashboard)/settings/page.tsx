import { createClient } from "@/lib/supabase/server";
import { AccountForm } from "@/components/settings/account-form";

export const metadata = {
  title: "Account Settings - Einfach Admin",
  description: "Manage your account settings.",
};

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-fraunces">Account Settings</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Manage your personal profile and account preferences.
        </p>
      </div>

      <AccountForm user={user} profile={profile} />
    </div>
  );
}
