import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/queries/projects";
import { ProjectForm } from "@/components/projects/project-form";

export const metadata: Metadata = {
  title: "Edit Project | Einfach Admin",
  description: "Edit portfolio project",
};

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const project = await getProjectById(resolvedParams.id);

  if (!project) {
    notFound();
  }

  return <ProjectForm initialData={project} />;
}
