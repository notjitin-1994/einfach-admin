import { getConsultations } from "@/lib/queries/consultations";
import { columns } from "@/components/consultations/columns";
import { DataTable } from "@/components/consultations/data-table";

export default async function ConsultationsPage() {
  const consultations = await getConsultations();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-light tracking-tight">
          Consultations
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          All consultation requests from the website.
        </p>
      </div>

      <DataTable columns={columns} data={consultations} />
    </div>
  );
}
