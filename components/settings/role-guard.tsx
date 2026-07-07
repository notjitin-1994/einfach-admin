import React from "react";
import { AlertCircle } from "lucide-react";

interface RoleGuardProps {
  userRole: string;
  allowedRoles: string[];
  children: React.ReactNode;
}

export function RoleGuard({ userRole, allowedRoles, children }: RoleGuardProps) {
  if (allowedRoles.includes(userRole)) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center border rounded-sm border-dashed">
      <AlertCircle className="w-12 h-12 mb-4 text-muted-foreground" />
      <h3 className="text-lg font-medium">Access Denied</h3>
      <p className="text-sm text-muted-foreground mt-2 max-w-sm">
        You do not have permission to view this page. Please contact an owner if you believe this is a mistake.
      </p>
    </div>
  );
}
