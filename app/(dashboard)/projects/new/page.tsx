import { Metadata } from "next";
import { ProjectForm } from "@/components/projects/project-form";

export const metadata: Metadata = {
  title: "New Project | Einfach Admin",
  description: "Create a new portfolio project",
};

export default function NewProjectPage() {
  return <ProjectForm />;
}
