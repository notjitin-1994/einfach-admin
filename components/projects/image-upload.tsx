"use client";

import React, { useState, useRef, useCallback } from "react";
import { UploadCloud, X, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  value?: string | null;
  onChange: (url: string) => void;
  folderPath: string; // e.g., "projects/my-slug"
  bucket?: string; // defaults to "media"
  className?: string;
}

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export function ImageUpload({
  value,
  onChange,
  folderPath,
  bucket = "media",
  className,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        await handleFiles(e.dataTransfer.files[0]);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [folderPath, bucket]
  );

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await handleFiles(e.target.files[0]);
    }
  };

  const handleFiles = async (file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Invalid file type. Only JPG, PNG, WEBP, and AVIF are allowed.");
      return;
    }

    if (file.size > MAX_SIZE) {
      toast.error("File is too large. Maximum size is 5MB.");
      return;
    }

    setIsUploading(true);
    setProgress(0);

    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `${folderPath}/${fileName}`;

      // Simulate progress for UI since Supabase JS doesn't have native upload progress for standard upload yet
      const progressInterval = setInterval(() => {
        setProgress((prev) => (prev >= 90 ? 90 : prev + 10));
      }, 100);

      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, { upsert: false });

      clearInterval(progressInterval);

      if (error) {
        throw error;
      }

      setProgress(100);

      const { data: publicUrlData } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath);

      onChange(publicUrlData.publicUrl);
      toast.success("Image uploaded successfully");
    } catch (err: any) {
      console.error("Upload error:", err);
      toast.error(err.message || "Failed to upload image");
    } finally {
      setIsUploading(false);
      setProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const removeImage = () => {
    // Note: This just removes it from the form state.
    // Cleanup from storage would happen on save or via a separate cleanup job.
    onChange("");
  };

  return (
    <div className={cn("w-full", className)}>
      {value ? (
        <div className="relative group rounded-sm overflow-hidden border border-border bg-muted/50 aspect-video">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Uploaded preview"
            className="w-full h-full object-cover transition-opacity group-hover:opacity-80"
          />
          <button
            type="button"
            onClick={removeImage}
            className="absolute top-2 right-2 p-1.5 bg-background/80 backdrop-blur-sm rounded-sm text-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors opacity-0 group-hover:opacity-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-sm cursor-pointer transition-colors bg-muted/30 aspect-video",
            isDragging
              ? "border-primary bg-primary/5"
              : "border-border hover:bg-muted/50 hover:border-primary/50",
            isUploading && "pointer-events-none opacity-80"
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={ALLOWED_TYPES.join(",")}
            onChange={handleFileSelect}
            className="hidden"
            disabled={isUploading}
          />

          {isUploading ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <div className="w-48 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-muted-foreground font-medium">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="p-3 bg-background rounded-full shadow-sm mb-2">
                <UploadCloud className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">
                Drag & drop your image here
              </p>
              <p className="text-xs text-muted-foreground">
                or click to browse from your computer
              </p>
              <div className="flex items-center gap-2 mt-4 text-[10px] text-muted-foreground font-mono">
                <span>PNG, JPG, WEBP, AVIF</span>
                <span>•</span>
                <span>Max 5MB</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
