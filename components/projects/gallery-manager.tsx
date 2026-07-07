"use client";

import React, { useState, useRef, useCallback } from "react";
import { UploadCloud, X, Loader2, GripVertical } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

export interface GalleryImage {
  url: string;
  alt: string;
  order: number;
}

interface GalleryManagerProps {
  value: GalleryImage[];
  onChange: (images: GalleryImage[]) => void;
  folderPath: string; // e.g., "projects/my-slug/gallery"
  bucket?: string; // defaults to "media"
}

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export function GalleryManager({
  value = [],
  onChange,
  folderPath,
  bucket = "media",
}: GalleryManagerProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = async (files: File[]) => {
    const validFiles = files.filter((f) => ALLOWED_TYPES.includes(f.type) && f.size <= MAX_SIZE);
    
    if (validFiles.length !== files.length) {
      toast.error("Some files were skipped. Ensure they are JPG/PNG/WEBP/AVIF and under 5MB.");
    }

    if (validFiles.length === 0) return;

    setIsUploading(true);
    let uploadedCount = 0;
    const newImages: GalleryImage[] = [...value];

    for (const file of validFiles) {
      try {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `${folderPath}/${fileName}`;

        const { error } = await supabase.storage
          .from(bucket)
          .upload(filePath, file, { upsert: false });

        if (error) throw error;

        const { data: publicUrlData } = supabase.storage
          .from(bucket)
          .getPublicUrl(filePath);

        newImages.push({
          url: publicUrlData.publicUrl,
          alt: "",
          order: newImages.length,
        });
        uploadedCount++;
      } catch (err: any) {
        console.error("Upload error:", err);
        toast.error(`Failed to upload ${file.name}`);
      }
    }

    if (uploadedCount > 0) {
      onChange(newImages);
      toast.success(`Uploaded ${uploadedCount} image(s) successfully`);
    }

    setIsUploading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...value];
    newImages.splice(index, 1);
    // Re-assign order
    const reordered = newImages.map((img, i) => ({ ...img, order: i }));
    onChange(reordered);
  };

  const updateAltText = (index: number, alt: string) => {
    const newImages = [...value];
    newImages[index].alt = alt;
    onChange(newImages);
  };

  // Drag and drop reordering
  const onDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const onDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const onDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) return;

    const newImages = [...value];
    const [draggedImage] = newImages.splice(draggedIndex, 1);
    newImages.splice(dropIndex, 0, draggedImage);

    // Re-assign order
    const reordered = newImages.map((img, i) => ({ ...img, order: i }));
    onChange(reordered);
    setDraggedIndex(null);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {value.map((img, index) => (
          <div
            key={`${img.url}-${index}`}
            draggable
            onDragStart={(e) => onDragStart(e, index)}
            onDragOver={(e) => onDragOver(e, index)}
            onDrop={(e) => onDrop(e, index)}
            className={cn(
              "group relative flex flex-col gap-2 rounded-sm border border-border p-2 bg-card",
              draggedIndex === index && "opacity-50"
            )}
          >
            <div className="relative aspect-video rounded-sm overflow-hidden bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.alt || `Gallery image ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 p-1 bg-background/80 backdrop-blur-sm rounded-sm text-muted-foreground cursor-grab active:cursor-grabbing">
                <GripVertical className="w-4 h-4" />
              </div>
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 p-1.5 bg-background/80 backdrop-blur-sm rounded-sm text-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors opacity-0 group-hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <Input
              value={img.alt}
              onChange={(e) => updateAltText(index, e.target.value)}
              placeholder="Alt text"
              className="h-8 text-xs"
            />
          </div>
        ))}

        <div
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "flex flex-col items-center justify-center min-h-[140px] aspect-video border-2 border-dashed rounded-sm cursor-pointer transition-colors bg-muted/30",
            "border-border hover:bg-muted/50 hover:border-primary/50",
            isUploading && "pointer-events-none opacity-80"
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={ALLOWED_TYPES.join(",")}
            onChange={handleFileSelect}
            className="hidden"
            disabled={isUploading}
          />

          {isUploading ? (
            <div className="flex flex-col items-center gap-2 text-primary">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span className="text-xs font-medium">Uploading...</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <UploadCloud className="w-6 h-6" />
              <span className="text-xs font-medium">Add Images</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
