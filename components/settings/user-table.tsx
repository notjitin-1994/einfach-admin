"use client";

import { useState } from "react";
import { format } from "date-fns";
import { MoreHorizontal, Trash, Shield } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { updateUserRole, removeUser } from "@/lib/actions/users";
import type { Database } from "@/lib/supabase/database.types";

type Profile = Database["public"]["Tables"]["profiles"]["Row"] & { last_sign_in_at?: string };

interface UserTableProps {
  users: Profile[];
  currentUserId: string;
}

export function UserTable({ users, currentUserId }: UserTableProps) {
  const [userToRemove, setUserToRemove] = useState<string | null>(null);
  const [pendingSelfRole, setPendingSelfRole] = useState<{userId: string, role: string} | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleRoleChange = async (userId: string, newRole: string) => {
    if (userId === currentUserId && newRole !== "owner") {
      setPendingSelfRole({ userId, role: newRole });
      return;
    }
    await executeRoleChange(userId, newRole);
  };

  const executeRoleChange = async (userId: string, newRole: string) => {
    try {
      setIsUpdating(true);
      await updateUserRole(userId, newRole);
      toast.success("User role updated");
    } catch (error: any) {
      toast.error(error.message || "Failed to update role");
    } finally {
      setIsUpdating(false);
      setPendingSelfRole(null);
    }
  };

  const handleRemoveUser = async () => {
    if (!userToRemove) return;
    try {
      setIsUpdating(true);
      await removeUser(userToRemove);
      toast.success("User removed successfully");
      setUserToRemove(null);
    } catch (error: any) {
      toast.error(error.message || "Failed to remove user");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      <div className="rounded-sm border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Last Sign In</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => {
              const isCurrentUser = user.id === currentUserId;
              const displayName = [user.first_name, user.last_name].filter(Boolean).join(" ") || "No Name";

              return (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{displayName} {isCurrentUser && "(You)"}</span>
                      <span className="text-sm text-muted-foreground">{user.email}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                      <Select
                        value={user.role}
                        onValueChange={(val) => val && handleRoleChange(user.id, val)}
                        disabled={isUpdating || (isCurrentUser && user.role !== "owner")}
                      >
                        <SelectTrigger className="w-[120px] rounded-sm h-8">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="viewer">Viewer</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="owner">Owner</SelectItem>
                        </SelectContent>
                      </Select>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {user.last_sign_in_at ? format(new Date(user.last_sign_in_at), "MMM d, yyyy HH:mm") : "Never"}
                  </TableCell>
                  <TableCell>
                    {!isCurrentUser && (
                      <DropdownMenu>
                        <DropdownMenuTrigger render={<Button variant="ghost" className="h-8 w-8 p-0 rounded-sm" />}>
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer"
                            onClick={() => setUserToRemove(user.id)}
                          >
                            <Trash className="mr-2 h-4 w-4" />
                            Remove User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
            {users.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={!!userToRemove} onOpenChange={(open) => !open && setUserToRemove(null)}>
        <AlertDialogContent className="rounded-sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently remove the user from the system and they will no longer be able to log in.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-sm" disabled={isUpdating}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-sm"
              onClick={(e) => {
                e.preventDefault();
                handleRemoveUser();
              }}
              disabled={isUpdating}
            >
              {isUpdating ? "Removing..." : "Remove User"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={!!pendingSelfRole} onOpenChange={(open) => !open && setPendingSelfRole(null)}>
        <AlertDialogContent className="rounded-sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Change your role?</AlertDialogTitle>
            <AlertDialogDescription>
              You are about to change your own role to <strong>{pendingSelfRole?.role}</strong>. Once you do this, you will lose owner privileges and another owner will have to promote you back if you need owner access again.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-sm" disabled={isUpdating}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="rounded-sm"
              onClick={(e) => {
                e.preventDefault();
                if (pendingSelfRole) {
                  executeRoleChange(pendingSelfRole.userId, pendingSelfRole.role);
                }
              }}
              disabled={isUpdating}
            >
              {isUpdating ? "Updating..." : "Yes, change my role"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
