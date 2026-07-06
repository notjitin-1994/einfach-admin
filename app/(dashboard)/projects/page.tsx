import { Metadata } from "next";
import { getProjects } from "@/lib/queries/projects";
import { ProjectsClient } from "./projects-client";

export const metadata: Metadata = {
  title: "Projects | Einfach Admin",
  description: "Manage portfolio projects",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return <ProjectsClient initialProjects={projects} />;
}
