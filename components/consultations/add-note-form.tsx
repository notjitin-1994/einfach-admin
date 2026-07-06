"use client";

import { useTransition } from "react";
import { addNote } from "@/lib/actions/consultations";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";

const formSchema = z.object({
  content: z.string().min(1, "Note content cannot be empty"),
});

export function AddNoteForm({ consultationId }: { consultationId: string }) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    startTransition(async () => {
      try {
        await addNote(consultationId, values.content);
        form.reset();
        toast.success("Note added successfully");
      } catch (err) {
        console.error("Failed to add note:", err);
        toast.error("Failed to add note");
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Textarea
                  placeholder="Add a note..."
                  disabled={isPending}
                  className="min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end">
          <Button type="submit" disabled={isPending} className="rounded-sm">
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Post Note
          </Button>
        </div>
      </form>
    </Form>
  );
}
