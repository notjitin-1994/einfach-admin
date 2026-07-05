import { SidebarTrigger } from "@/components/ui/sidebar";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { UserMenu } from "@/components/layout/user-menu";
import { User } from "@supabase/supabase-js";

export function Topbar({ user, profile }: { user: User; profile: any }) {
  return (
    <header className="h-14 flex items-center justify-between px-4 border-b border-border bg-background">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <Breadcrumbs />
      </div>
      <div className="flex items-center gap-4">
        <UserMenu user={user} profile={profile} />
      </div>
    </header>
  );
}
