"use client";

import { useState, useEffect, useTransition } from "react";
import {
  Layers,
  Smartphone,
  Monitor,
  PenTool,
  Code,
  Camera,
  Video,
  Globe,
  Search,
  Settings,
  Mail,
  MessageSquare,
  BarChart,
  Briefcase,
  LayoutTemplate,
  Megaphone,
  GripVertical,
  Pencil,
  Trash2,
  LucideIcon
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Layers,
  Smartphone,
  Monitor,
  PenTool,
  Code,
  Camera,
  Video,
  Globe,
  Search,
  Settings,
  Mail,
  MessageSquare,
  BarChart,
  Briefcase,
  LayoutTemplate,
  Megaphone,
};
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
import { ServiceForm } from "./service-form";
import { deleteService, reorderServices } from "@/lib/actions/services";
import { Database } from "@/lib/supabase/database.types";

type Service = Database["public"]["Tables"]["services"]["Row"];

interface ServiceListProps {
  initialServices: Service[];
}

export function ServiceList({ initialServices }: ServiceListProps) {
  const [services, setServices] = useState(initialServices);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  
  const [editingService, setEditingService] = useState<Service | undefined>(undefined);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [isPending, startTransition] = useTransition();

  // Sync state if props change (e.g. server revalidation)
  // Just trusting parent to pass new data on revalidation
  useEffect(() => {
    if (!draggedId && !isPending) {
      setServices(initialServices);
    }
  }, [initialServices, draggedId, isPending]);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = "move";
    // Slight delay so the element doesn't disappear immediately
    setTimeout(() => {
      const el = document.getElementById(`service-${id}`);
      if (el) el.classList.add("opacity-50");
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent, id: string) => {
    setDraggedId(null);
    const el = document.getElementById(`service-${id}`);
    if (el) el.classList.remove("opacity-50");
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = async (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedId || draggedId === targetId) return;

    const items = [...services];
    const draggedIdx = items.findIndex((s) => s.id === draggedId);
    const targetIdx = items.findIndex((s) => s.id === targetId);
    
    if (draggedIdx < 0 || targetIdx < 0) return;

    const [draggedItem] = items.splice(draggedIdx, 1);
    items.splice(targetIdx, 0, draggedItem);

    setServices(items);

    startTransition(async () => {
      try {
        await reorderServices(items.map((s) => s.id));
        toast.success("Services reordered");
      } catch (error) {
        console.error(error);
        toast.error("Failed to reorder services");
        setServices(initialServices); // Revert on failure
      }
    });
  };

  const handleDelete = async () => {
    if (!deletingId) return;
    setIsDeleting(true);
    try {
      await deleteService(deletingId);
      toast.success("Service deleted");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete service");
    } finally {
      setIsDeleting(false);
      setDeletingId(null);
    }
  };

  const getIcon = (iconName: string | null) => {
    if (!iconName) return <Layers className="h-5 w-5 text-muted-foreground" />;
    const Icon = ICON_MAP[iconName];
    return Icon ? <Icon className="h-5 w-5 text-muted-foreground" /> : <Layers className="h-5 w-5 text-muted-foreground" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-display text-2xl font-light">Services</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage the services displayed on the marketing site. Drag to reorder.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingService(undefined);
            setIsFormOpen(true);
          }}
        >
          Add Service
        </Button>
      </div>

      <div className="space-y-2">
        {services.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 border border-dashed border-border rounded-sm">
            <Layers className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <p className="font-display text-lg">No services yet</p>
            <p className="text-sm text-muted-foreground mt-1 text-center max-w-sm">
              Add services to display them on your marketing site's services page.
            </p>
          </div>
        ) : (
          services.map((service) => (
            <div
              key={service.id}
              id={`service-${service.id}`}
              draggable
              onDragStart={(e) => handleDragStart(e, service.id)}
              onDragEnd={(e) => handleDragEnd(e, service.id)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, service.id)}
              onClick={() => {
                setEditingService(service);
                setIsFormOpen(true);
              }}
              className="flex items-center gap-4 p-4 border border-border bg-card rounded-sm hover:border-primary/30 transition-colors group cursor-pointer"
            >
              <div 
                className="cursor-grab text-muted-foreground hover:text-foreground"
                onClick={(e) => e.stopPropagation()}
              >
                <GripVertical className="h-5 w-5" />
              </div>
              
              <div className="h-10 w-10 flex items-center justify-center rounded-sm bg-muted/50 border border-border shrink-0">
                {getIcon(service.icon)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-sm truncate">{service.title}</h3>
                  {!service.is_active && (
                    <Badge variant="secondary" className="text-[10px] h-5 px-1.5 font-normal">
                      Inactive
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground truncate mt-0.5">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 border-none hover:bg-secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingService(service);
                    setIsFormOpen(true);
                  }}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 border-none text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeletingId(service.id);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      <ServiceForm
        service={editingService}
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
      />

      <AlertDialog open={!!deletingId} onOpenChange={(open) => !open && setDeletingId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the service.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-[hsl(var(--accent-deep))]"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
