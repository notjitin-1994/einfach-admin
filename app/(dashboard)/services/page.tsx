import { Metadata } from "next";
import { getServices } from "@/lib/queries/services";
import { ServiceList } from "@/components/services/service-list";

export const metadata: Metadata = {
  title: "Services | Einfach Admin",
  description: "Manage your services.",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="max-w-4xl mx-auto">
      <ServiceList initialServices={services} />
    </div>
  );
}
